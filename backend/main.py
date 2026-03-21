"""
AI Adaptive Onboarding Engine — FastAPI Entry Point
====================================================

Lightweight application shell that mounts route modules and configures
middleware. All domain logic lives in ``services/``.
"""

import os
from dotenv import load_dotenv

# Load environment variables from .env file in the root directory
# Use absolute path: backend/main.py -> up 1 level -> root -> .env
env_path = os.path.join(os.path.dirname(__file__), "../.env")
load_dotenv(dotenv_path=env_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.analyze import router as analyze_router
from routes.explain import router as explain_router
from routes.progress import router as progress_router

app = FastAPI(
    title="AI Adaptive Onboarding Engine",
    description=(
        "Upload a resume and job description to receive a structured "
        "skill-gap analysis, personalised learning path, and resource "
        "recommendations."
    ),
    version="0.1.0",
)

# ── CORS — allow the React dev server ────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Mount routes ─────────────────────────────────────────────────
app.include_router(analyze_router)
app.include_router(explain_router)
app.include_router(progress_router)


@app.get("/")
async def root():
    """Health-check / landing endpoint."""
    return {"status": "ok", "service": "AI Adaptive Onboarding Engine"}
