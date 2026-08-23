# rag.py
import os
import time
import pickle
import logging
from typing import List, Dict, Any, Optional, Tuple
from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer, CrossEncoder

from config import (
    PDF_PATH, EMBEDDING_MODEL_NAME, RERANKER_MODEL_NAME,
    CHUNK_SIZE, CHUNK_OVERLAP, MIN_CHUNK_WORDS,
    TOP_K, TFIDF_WEIGHT, BM25_WEIGHT, SEMANTIC_WEIGHT,
    RERANK_TOP_N, SIMILARITY_THRESHOLD,
    OLLAMA_URL, OLLAMA_MODEL,
    DATA_DIR, MODELS_DIR, CACHE_DIR
)
from utils.pdf_loader import (
    load_pdf_pages, clean_pages, extract_metadata, remove_front_matter
)
from utils.chunking import (
    adaptive_chunk_pages, filter_chunks_by_word_count, remove_artifact_chunks
)
from retrieval import (
    build_tfidf_index, build_bm25_index, hybrid_search,
    rerank_candidates, remove_duplicate_chunks,
    min_max_normalize
)
from generator import generate_rag_response

logger = logging.getLogger(__name__)


class RAGSystem:
    """Main RAG system for diabetes nutrition."""

    def __init__(self, pdf_path: Optional[str] = None):
        self.pdf_path = pdf_path or str(PDF_PATH)
        self.chunks = []
        self.tfidf_vectorizer = None
        self.tfidf_matrix = None
        self.bm25_index = None
        self.embedding_model = None
        self.embedding_matrix = None
        self.reranker = None
        self.is_initialized = False

    def load(self, force_reload: bool = False) -> bool:
        """Load or build the RAG system."""
        cache_file = CACHE_DIR / "rag_index.pkl"

        if cache_file.exists() and not force_reload:
            try:
                with open(cache_file, "rb") as f:
                    data = pickle.load(f)
                self.chunks = data["chunks"]
                self.tfidf_vectorizer = data["tfidf_vectorizer"]
                self.tfidf_matrix = data["tfidf_matrix"]
                self.bm25_index = data["bm25_index"]
                self.embedding_model = data["embedding_model"]
                self.embedding_matrix = data["embedding_matrix"]
                from sentence_transformers import CrossEncoder
                self.reranker = CrossEncoder(RERANKER_MODEL_NAME)
                self.is_initialized = True
                print("Embedding model:", self.embedding_model)
                print("Reranker:", self.reranker)
                logger.info(f"Loaded RAG system from cache: {len(self.chunks)} chunks")
                return True
            except Exception as e:
                logger.warning(f"Failed to load cache: {e}")

        return self.build()

    def build(self) -> bool:
        """Build the RAG system from scratch."""
        try:
            logger.info("Starting RAG system build...")
            start_time = time.time()

            # 1. Load and clean PDF
            logger.info("Loading PDF...")
            pages = load_pdf_pages(self.pdf_path)
            pages = clean_pages(pages)
            pages = extract_metadata(pages)
            pages = remove_front_matter(pages)

            # 2. Chunk
            logger.info("Chunking pages...")
            self.chunks = adaptive_chunk_pages(
                pages,
                target_words=CHUNK_SIZE,
                overlap_words=CHUNK_OVERLAP,
                min_chunk_words=MIN_CHUNK_WORDS
            )
            self.chunks = filter_chunks_by_word_count(self.chunks, MIN_CHUNK_WORDS)
            self.chunks = remove_artifact_chunks(self.chunks)

            texts = [c["chunk_text"] for c in self.chunks]

            # 3. Build TF-IDF
            logger.info("Building TF-IDF index...")
            self.tfidf_vectorizer, self.tfidf_matrix = build_tfidf_index(texts)

            # 4. Build BM25
            logger.info("Building BM25 index...")
            self.bm25_index = build_bm25_index(self.chunks)

            # 5. Build embeddings
            logger.info("Building embedding index...")
            self.embedding_model = SentenceTransformer(EMBEDDING_MODEL_NAME)
            self.embedding_matrix = self.embedding_model.encode(
                texts,
                batch_size=32,
                show_progress_bar=True,
                convert_to_numpy=True,
                normalize_embeddings=True
            )

            # 6. Load reranker
            logger.info("Loading reranker...")
            self.reranker = CrossEncoder(RERANKER_MODEL_NAME)

            self.is_initialized = True

            # Save cache
            try:
                with open(CACHE_DIR / "rag_index.pkl", "wb") as f:
                    pickle.dump({
                        "chunks": self.chunks,
                        "tfidf_vectorizer": self.tfidf_vectorizer,
                        "tfidf_matrix": self.tfidf_matrix,
                        "bm25_index": self.bm25_index,
                        "embedding_model": self.embedding_model,
                        "embedding_matrix": self.embedding_matrix,
                    }, f)
                logger.info("Saved RAG system to cache")
            except Exception as e:
                logger.warning(f"Failed to save cache: {e}")

            elapsed = time.time() - start_time
            logger.info(f"RAG system built in {elapsed:.2f}s, {len(self.chunks)} chunks")

            return True

        except Exception as e:
            logger.error(f"Failed to build RAG system: {e}")
            self.is_initialized = False
            return False

    def search(
        self,
        query: str,
        top_k: int = TOP_K,
        use_reranker: bool = True,
        use_duplicate_removal: bool = True,
    ) -> List[Dict[str, Any]]:
        """Search the RAG system."""
        if not self.is_initialized:
            raise RuntimeError("RAG system not initialized")

        start_time = time.time()

        # 1. Initial hybrid search
        results = hybrid_search(
            query=query,
            chunks=self.chunks,
            tfidf_vectorizer=self.tfidf_vectorizer,
            tfidf_matrix=self.tfidf_matrix,
            bm25_index=self.bm25_index,
            embedding_model=self.embedding_model,
            embedding_matrix=self.embedding_matrix,
            top_k=top_k * 2 if (use_reranker or use_duplicate_removal) else top_k,
            tfidf_weight=TFIDF_WEIGHT,
            bm25_weight=BM25_WEIGHT,
            semantic_weight=SEMANTIC_WEIGHT,
        )

        # 2. Rerank
        if use_reranker and results:
            results = rerank_candidates(
                query=query,
                candidates=results,
                reranker=self.reranker,
                top_n=RERANK_TOP_N
            )

        # 3. Remove duplicates
        if use_duplicate_removal and results:
            results = remove_duplicate_chunks(
                chunks=results,
                embedding_model=self.embedding_model,
                similarity_threshold=SIMILARITY_THRESHOLD
            )

        # 4. Format results
        for r in results:
            r["score"] = r.get("final_score", 0.0)

        # Add confidence
        if results:
            best_score = max(r.get("rerank_score", r.get("final_score", 0)) for r in results)
            if best_score >= 2.5:
                confidence = "High"
            elif best_score >= 1.0:
                confidence = "Medium"
            else:
                confidence = "Low"
        else:
            confidence = "Low"

        elapsed = (time.time() - start_time) * 1000
        print("=" * 100)

        for r in results:
         print("PAGE:", r["page"])
         print("CHUNK:", r["chunk_id"])
         print(r["text"])
         print("-" * 100)

        return {
            "results": results,
            "confidence": confidence,
            "retrieval_time_ms": elapsed
        }
    def generate(
        self,
        query: str,
        top_k: int = TOP_K,
        temperature: float = 0.1,
        max_tokens: int = 300,
    ):
        print("=" * 80)
        print("INSIDE GENERATE")
        print("Query:", query)

        # Search
        search_result = self.search(query, top_k=top_k)

        print("=" * 80)
        print("Retrieved Chunks")
        print("=" * 80)

        for i, chunk in enumerate(search_result["results"]):
            print(f"\nChunk {i + 1}")
            print("Score:", chunk.get("score"))
            print("Page:", chunk.get("page"))
            print("-" * 50)
            print(chunk["text"][:500])
            print("-" * 50)

        if not search_result["results"]:
            print("No chunks found")
            return {
                "answer": "No relevant context was found."
            }

        print("=" * 80)
        print("CALLING OLLAMA")
        print("=" * 80)

        response = generate_rag_response(
            query=query,
            retrieved_chunks=search_result["results"],
            ollama_url=OLLAMA_URL,
            model=OLLAMA_MODEL,
            temperature=temperature,
            max_tokens=max_tokens,
        )

        return {
            "answer": response["answer"]
        }