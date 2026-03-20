"""
API routes for the analysis endpoint.

Handles file upload, text extraction, and delegates to the analysis
pipeline. Returns structured JSON conforming to ``AnalysisResponse``.
"""

from fastapi import APIRouter, File, UploadFile, HTTPException

from utils.pdf_extractor import extract_text
from services.pipeline import run_analysis
from models.schemas import AnalysisResponse

router = APIRouter()


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze(
    resume: UploadFile = File(..., description="Candidate resume (PDF)"),
    jd: UploadFile = File(..., description="Job description (PDF or TXT)"),
):
    """Analyse a resume against a job description.

    Accepts two file uploads, extracts text from each, runs the
    analysis pipeline, and returns structured skill-gap analysis,
    learning path, resources, and reasoning.
    """
    # ── Read uploaded files ──────────────────────────────────────
    try:
        resume_bytes = await resume.read()
        jd_bytes = await jd.read()
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Error reading files: {exc}")

    # ── Extract text ─────────────────────────────────────────────
    try:
        resume_text = extract_text(resume_bytes, resume.filename or "resume.pdf")
        jd_text = extract_text(jd_bytes, jd.filename or "jd.pdf")
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc))

    # ── Run pipeline ─────────────────────────────────────────────
    result = run_analysis(resume_text, jd_text)
    return result
