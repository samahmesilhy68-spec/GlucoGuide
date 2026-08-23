import requests
from typing import List, Dict, Any
import logging

logger = logging.getLogger(__name__)


# ==========================================================
# Build Context
# ==========================================================

def build_context_from_chunks(chunks: List[Dict[str, Any]]) -> str:
    context_parts = []

    for chunk in chunks:
        page = chunk.get("page", 0)
        chunk_id = chunk.get("chunk_id", "")
        text = chunk.get("text", "")

        context_parts.append(
            f"[Page {page} | {chunk_id}]\n{text}"
        )

    return "\n\n-----------------------------\n\n".join(context_parts)


# ==========================================================
# Prompt
# ==========================================================

def build_prompt(query: str, context: str) -> str:
    return f"""
You are a professional medical assistant specialized in diabetes nutrition.

You must answer ONLY using the information found in the provided context.

Rules:

1. Use ONLY the provided context.
3. If multiple context chunks contain parts of the answer, combine them into one complete answer.
4. If the question asks about Type 2 diabetes, ignore information related to Type 1 diabetes unless the user explicitly asks for a comparison.
5. If the question asks about Type 1 diabetes, ignore information related to Type 2 diabetes unless the user explicitly asks for a comparison.
6. Do NOT invent information.
7. Do NOT copy the context word-for-word unless necessary.
8. Write the answer naturally using bullet points whenever appropriate.
9. If the answer cannot be found in the context, reply ONLY with:

"The provided document does not contain enough information to answer this question."

------------------------
CONTEXT
------------------------

{context}

------------------------
QUESTION
------------------------

{query}

------------------------
FINAL ANSWER
------------------------
"""


# ==========================================================
# Ollama
# ==========================================================

def generate_answer_ollama(
    prompt: str,
    model: str,
    ollama_url: str,
    temperature: float,
    max_tokens: int,
):

    print("\n================ OLLAMA =================")
    print("Model:", model)
    print("URL:", ollama_url)

    payload = {
    "model": model,
    "prompt": prompt,
    "stream": False,
    "options": {
        "temperature": 0.1,
        "num_predict": max_tokens
    }
}

    response = requests.post(
        ollama_url,
        json=payload,
        timeout=600
    )

    print("STATUS:", response.status_code)

    response.raise_for_status()

    result = response.json()

    print("OLLAMA RESPONSE:")
    print(result)

    return result.get("response", "")


# ==========================================================
# RAG Generation
# ==========================================================

def generate_rag_response(
    query: str,
    retrieved_chunks: List[Dict[str, Any]],
    ollama_url: str,
    model: str,
    temperature: float,
    max_tokens: int,
) -> Dict[str, Any]:

    if not retrieved_chunks:
        return {
            "answer": "No retrieved chunks."
            
        }

    print("\n================ RETRIEVED CHUNKS ================")
    print("Chunks:", len(retrieved_chunks))

    context = build_context_from_chunks(retrieved_chunks)

    print("\n" + "=" * 120)
    print("CONTEXT SENT TO LLM")
    print("=" * 120)
    print(context)
    print("=" * 120 + "\n")

    print("Context Length:", len(context))

    prompt = build_prompt(query, context)

    answer = generate_answer_ollama(
        prompt=prompt,
        model=model,
        ollama_url=ollama_url,
        temperature=temperature,
        max_tokens=max_tokens,
    )

    if answer is None:
        answer = "Failed to generate answer."

    pages = sorted(
        list(
            set(
                c.get("page", c.get("metadata", {}).get("page_number"))
                for c in retrieved_chunks
            )
        )
    )

    return {
        "answer": answer,
        "pages": pages,
        "context_used": [c.get("chunk_id", "") for c in retrieved_chunks],
    }