# config.py
import os
from pathlib import Path

# Base paths
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
MODELS_DIR = BASE_DIR / "models"
CACHE_DIR = BASE_DIR / "cache"

# Create directories if they don't exist
for dir_path in [DATA_DIR, MODELS_DIR, CACHE_DIR]:
    dir_path.mkdir(exist_ok=True)

# PDF Path (update this to your actual PDF path)
PDF_PATH = DATA_DIR / "Nutritional Management of Diabetes Mellitus - 2003 - Frost.pdf"

# Model settings
EMBEDDING_MODEL_NAME = "all-MiniLM-L6-v2"
RERANKER_MODEL_NAME = "cross-encoder/ms-marco-MiniLM-L12-v2"

# Ollama settings
OLLAMA_URL = "http://localhost:11434/api/generate"
OLLAMA_MODEL = "llama3.2:3b"


# Chunking settings
CHUNK_SIZE = 300
CHUNK_OVERLAP = 80
MIN_CHUNK_WORDS = 40

# Retrieval settings
TOP_K = 30
TFIDF_WEIGHT = 0.25
BM25_WEIGHT = 0.25
SEMANTIC_WEIGHT = 0.50

# Reranking settings
RERANK_TOP_N = 10
SIMILARITY_THRESHOLD = 0.90