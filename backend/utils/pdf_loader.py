# utils/pdf_loader.py
import re
from collections import Counter
from typing import List, Dict, Any, Optional
from pypdf import PdfReader


def load_pdf_pages(pdf_path: str) -> List[Dict[str, Any]]:
    """Load all pages from a PDF file."""
    reader = PdfReader(pdf_path)
    pages = []
    for page_number, page in enumerate(reader.pages, start=1):
        raw_text = page.extract_text() or ""
        pages.append({
            "source_file": pdf_path,
            "page_number": page_number,
            "raw_text": raw_text,
            "char_count": len(raw_text.strip()),
            "needs_ocr": len(raw_text.strip()) < 20,
        })
    return pages


def fix_pdf_artifacts(text: str) -> str:
    """Fix common PDF extraction artifacts."""
    # Join hyphenated words split across lines
    text = re.sub(r"(\w+)-\s*\n\s*(\w+)", r"\1\2", text)
    # Remove trailing spaces before newline
    text = re.sub(r"[ \t]+\n", "\n", text)
    # Replace multiple spaces/tabs
    text = re.sub(r"[ \t]+", " ", text)
    # Collapse excessive blank lines
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def remove_wiley_artifacts(text: str) -> str:
    """Remove Wiley publisher artifacts and boilerplate text."""
    patterns = [
        r"Downloaded from.*",
        r"See the Terms and Conditions.*",
        r"OA articles are governed by.*",
        r"Nutritional Management of Diabetes Mellitus\s*\.?\s*Edited by.*",
        r"&\s*2003\s*John Wiley.*",
        r"ISBN\s+[\dXx\-\s]+",
        r"https?://\S+",
        r"\S+@\S+",
        r"^\s*\d+\s*$",
        r"^\s*[ivxlcdmIVXLCDM]+\s*$",
    ]
    for pattern in patterns:
        text = re.sub(pattern, "", text, flags=re.IGNORECASE | re.MULTILINE)
    return text


def normalize_whitespace(text: str) -> str:
    """Join wrapped lines while preserving paragraph breaks."""
    text = re.sub(r"[ \t]+\n", "\n", text)
    paragraphs = re.split(r"\n\s*\n", text)
    cleaned = []
    for paragraph in paragraphs:
        paragraph = re.sub(r"\n", " ", paragraph)
        paragraph = re.sub(r"\s+", " ", paragraph).strip()
        if paragraph:
            cleaned.append(paragraph)
    return "\n\n".join(cleaned)


def clean_pages(pages: List[Dict[str, Any]], min_repetition: int = 3) -> List[Dict[str, Any]]:
    """Clean all pages from PDF."""
    # Detect repeated short headers/footers
    line_counts = Counter()
    for page in pages:
        for raw_line in page["raw_text"].split("\n"):
            line = raw_line.strip()
            if line and len(line) < 80:
                line_counts[line] += 1

    boilerplate = {line for line, count in line_counts.items() if count >= min_repetition}

    cleaned_pages = []
    for page in pages:
        kept_lines = []
        for raw_line in page["raw_text"].split("\n"):
            line = raw_line.rstrip()
            if not line.strip():
                kept_lines.append("")
                continue
            if line.strip() in boilerplate:
                continue
            kept_lines.append(line)

        clean_text = "\n".join(kept_lines)
        clean_text = fix_pdf_artifacts(clean_text)
        clean_text = remove_wiley_artifacts(clean_text)
        clean_text = normalize_whitespace(clean_text)

        cleaned_pages.append({
            **page,
            "clean_text": clean_text
        })

    return cleaned_pages


def extract_metadata(pages: List[Dict[str, Any]], publication_year: int = 2003) -> List[Dict[str, Any]]:
    """Attach metadata to each page."""
    for page in pages:
        page["metadata"] = {
            "publication_year": publication_year,
            "source_file": page["source_file"].split("/")[-1].split("\\")[-1],
            "page_number": page["page_number"],
            "word_count": len(page["clean_text"].split()),
            "char_count": len(page["clean_text"]),
        }
    return pages


def remove_front_matter(pages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Remove front matter pages."""
    skip_patterns = [
        r"copyright",
        r"contents",
        r"list of contributors",
        r"john wiley",
        r"wiley",
        r"isbn",
        r"library of congress",
        r"downloaded from",
    ]

    filtered_pages = []
    for page in pages:
        text = page["clean_text"].lower()
        word_count = len(page["clean_text"].split())

        remove_page = False
        if page["page_number"] <= 10:
            if any(re.search(pattern, text) for pattern in skip_patterns):
                remove_page = True
            elif word_count < 50:
                remove_page = True

        if not remove_page:
            filtered_pages.append(page)

    return filtered_pages