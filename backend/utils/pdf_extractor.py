"""
Utility for extracting text content from uploaded files.

Supports PDF files via PyPDF2 and falls back to plain-text decoding
for non-PDF inputs (e.g. .txt files).
"""

from io import BytesIO
from PyPDF2 import PdfReader


def extract_text(file_bytes: bytes, filename: str) -> str:
    """Extract text from a file's raw bytes.

    Args:
        file_bytes: The binary content of the uploaded file.
        filename:   Original filename (used to detect file type).

    Returns:
        Extracted text as a single string.
    """
    if filename.lower().endswith(".pdf"):
        try:
            return _extract_from_pdf(file_bytes)
        except Exception:
            # If PDF parsing fails, fall back to plain text decoding
            pass
    # Fallback: treat as plain text
    return file_bytes.decode("utf-8", errors="replace")


def _extract_from_pdf(file_bytes: bytes) -> str:
    """Extract text from a PDF using PyPDF2."""
    reader = PdfReader(BytesIO(file_bytes))
    pages_text = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages_text.append(text)
    if not pages_text:
        raise ValueError("PDF contains no extractable text.")
    return "\n".join(pages_text)
