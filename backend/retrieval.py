# retrieval.py
import re
import numpy as np
from collections import Counter
from typing import List, Dict, Any, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import logging

logger = logging.getLogger(__name__)


class MiniBM25:
    """Simple BM25 implementation."""

    def __init__(self, tokenized_docs: List[List[str]], k1: float = 1.5, b: float = 0.75):
        self.k1 = k1
        self.b = b
        self.docs = tokenized_docs
        self.N = len(tokenized_docs)
        self.doc_lens = [len(doc) for doc in tokenized_docs]
        self.avgdl = np.mean(self.doc_lens) if self.doc_lens else 0

        self.term_freqs = [Counter(doc) for doc in tokenized_docs]

        self.df = Counter()
        for doc in tokenized_docs:
            self.df.update(set(doc))

        self.idf = {
            term: np.log(1 + (self.N - df + 0.5) / (df + 0.5))
            for term, df in self.df.items()
        }

    def get_scores(self, query_tokens: List[str]) -> np.ndarray:
        scores = np.zeros(self.N, dtype=np.float32)
        for term in query_tokens:
            if term not in self.idf:
                continue
            idf = self.idf[term]
            for i, tf_dict in enumerate(self.term_freqs):
                tf = tf_dict.get(term, 0)
                if tf == 0:
                    continue
                denom = tf + self.k1 * (1 - self.b + self.b * self.doc_lens[i] / self.avgdl)
                scores[i] += (idf * tf * (self.k1 + 1)) / denom
        return scores


def simple_tokenize(text: str) -> List[str]:
    """Simple tokenizer for BM25."""
    return re.findall(r"\b[a-z0-9]+\b", text.lower())


def min_max_normalize(scores: np.ndarray) -> np.ndarray:
    """Normalize scores to [0, 1] range."""
    scores = np.asarray(scores, dtype=np.float32)
    if scores.size == 0:
        return scores
    lo = scores.min()
    hi = scores.max()
    if hi == lo:
        return np.zeros_like(scores)
    return (scores - lo) / (hi - lo + 1e-9)


def build_tfidf_index(texts: List[str]) -> Tuple[TfidfVectorizer, np.ndarray]:
    """Build TF-IDF index."""
    vectorizer = TfidfVectorizer(
        lowercase=True,
        strip_accents="unicode",
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.90,
        max_features=30000,
        sublinear_tf=True,
        norm="l2",
        dtype=np.float32
    )
    matrix = vectorizer.fit_transform(texts)
    return vectorizer, matrix


def build_bm25_index(chunks: List[Dict[str, Any]]) -> MiniBM25:
    """Build BM25 index from chunks."""
    tokenized_docs = [simple_tokenize(c["chunk_text"]) for c in chunks]
    return MiniBM25(tokenized_docs)


def hybrid_search(
    query: str,
    chunks: List[Dict[str, Any]],
    tfidf_vectorizer: TfidfVectorizer,
    tfidf_matrix: np.ndarray,
    bm25_index: MiniBM25,
    embedding_model,
    embedding_matrix: np.ndarray,
    top_k: int = 8,
    tfidf_weight: float = 0.25,
    bm25_weight: float = 0.25,
    semantic_weight: float = 0.50,
) -> List[Dict[str, Any]]:
    """Perform hybrid search combining TF-IDF, BM25, and semantic embeddings."""
    # TF-IDF
    query_vec = tfidf_vectorizer.transform([query])
    tfidf_scores = cosine_similarity(query_vec, tfidf_matrix).flatten()
    tfidf_scores = min_max_normalize(tfidf_scores)

    # BM25
    bm25_scores = bm25_index.get_scores(simple_tokenize(query))
    bm25_scores = min_max_normalize(bm25_scores)

    # Semantic
    query_embedding = embedding_model.encode([query], normalize_embeddings=True)
    semantic_scores = cosine_similarity(query_embedding, embedding_matrix).flatten()
    semantic_scores = min_max_normalize(semantic_scores)

    # Fusion
    final_scores = (
        tfidf_weight * tfidf_scores +
        bm25_weight * bm25_scores +
        semantic_weight * semantic_scores
    )

    ranked_idx = np.argsort(final_scores)[::-1][:top_k]

    results = []
    for idx in ranked_idx:
        results.append({
            "chunk_id": chunks[idx]["chunk_id"],
            "page": chunks[idx]["metadata"].get("page_number", 0),
            "final_score": float(final_scores[idx]),
            "tfidf": float(tfidf_scores[idx]),
            "bm25": float(bm25_scores[idx]),
            "semantic": float(semantic_scores[idx]),
            "text": chunks[idx]["chunk_text"],
        })

    return results


def rerank_candidates(
    query: str,
    candidates: List[Dict[str, Any]],
    reranker,
    top_n: int = 5,
) -> List[Dict[str, Any]]:
    """Rerank candidates using a cross-encoder."""
    if not candidates:
        return []

    pairs = [(query, c["text"]) for c in candidates]
    scores = reranker.predict(pairs)

    for i, candidate in enumerate(candidates):
        candidate["rerank_score"] = float(scores[i])

    sorted_candidates = sorted(candidates, key=lambda x: x.get("rerank_score", 0), reverse=True)
    return sorted_candidates[:top_n]


def remove_duplicate_chunks(
    chunks: List[Dict[str, Any]],
    embedding_model,
    similarity_threshold: float = 0.90
) -> List[Dict[str, Any]]:
    """Remove duplicate chunks based on semantic similarity."""
    if len(chunks) <= 1:
        return chunks

    texts = [c["text"] for c in chunks]
    embeddings = embedding_model.encode(texts, convert_to_numpy=True, normalize_embeddings=True)

    similarity = cosine_similarity(embeddings)
    keep = []

    for i in range(len(texts)):
        duplicate = False
        for j in keep:
            if similarity[i, j] >= similarity_threshold:
                duplicate = True
                break
        if not duplicate:
            keep.append(i)

    return [chunks[i] for i in keep]