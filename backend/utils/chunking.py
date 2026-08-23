import re
from typing import List, Dict, Any


def adaptive_chunk_pages(
    pages: List[Dict[str, Any]],
    target_words: int = 220,
    overlap_words: int = 80,
    min_chunk_words: int = 40,
):
    chunks = []
    chunk_id = 1

    for page in pages:

        text = page["clean_text"]

        # قسم الصفحة لفقرات
        paragraphs = re.split(r"\n\s*\n", text)

        current_chunk = ""

        for paragraph in paragraphs:

            paragraph = paragraph.strip()

            if not paragraph:
                continue

            current_words = len(current_chunk.split())
            paragraph_words = len(paragraph.split())

            if current_words + paragraph_words <= target_words:

                current_chunk += "\n\n" + paragraph

            else:

                chunk_text = current_chunk.strip()

                if len(chunk_text.split()) >= min_chunk_words:

                    chunks.append({
                        "chunk_id": f"chunk_{chunk_id:04d}",
                        "text": chunk_text,
                        "chunk_text": chunk_text,
                        "page": page["page_number"],
                        "metadata": page["metadata"],
                        "word_count": len(chunk_text.split())
                    })

                    chunk_id += 1

                # overlap
                previous_words = current_chunk.split()

                overlap = " ".join(previous_words[-overlap_words:])

                current_chunk = overlap + "\n\n" + paragraph

        chunk_text = current_chunk.strip()

        if len(chunk_text.split()) >= min_chunk_words:

            chunks.append({
                "chunk_id": f"chunk_{chunk_id:04d}",
                "text": chunk_text,
                "chunk_text": chunk_text,
                "page": page["page_number"],
                "metadata": page["metadata"],
                "word_count": len(chunk_text.split())
            })

            chunk_id += 1

    return chunks


def filter_chunks_by_word_count(
    chunks: List[Dict[str, Any]],
    min_words: int = 40,
):
    return [c for c in chunks if c["word_count"] >= min_words]


def remove_artifact_chunks(
    chunks: List[Dict[str, Any]]
):
    artifact_pattern = re.compile(r"(?:\s/[CF]\d+\s*){8,}")

    return [
        c
        for c in chunks
        if not artifact_pattern.search(c["chunk_text"])
    ]