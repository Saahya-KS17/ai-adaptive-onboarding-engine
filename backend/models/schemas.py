"""
Pydantic models defining the API request/response contracts.

These schemas enforce structured data throughout the analysis pipeline.
They are intentionally decoupled from internal service logic so the API
contract can evolve independently of the underlying algorithms.
"""

from typing import Dict, List, Optional
from pydantic import BaseModel, Field


class SkillEntry(BaseModel):
    """A single skill with an assessed proficiency level (1-5 scale)."""
    name: str = Field(..., description="Canonical skill name")
    level: int = Field(
        ..., ge=1, le=5,
        description="Proficiency level: 1=beginner … 5=expert"
    )


class SkillGap(BaseModel):
    """Represents the delta between a candidate's current level and the
    required level for a particular skill."""
    name: str
    gap: int = Field(
        ..., ge=0,
        description="Numeric gap (required_level - current_level)"
    )


class AnalysisResponse(BaseModel):
    """Top-level response returned by POST /analyze.

    Every field is populated by a dedicated service module so each piece
    can be swapped out independently (e.g. plug in an LLM for
    skill_extraction without touching gap_analysis).
    """
    resume_skills: List[SkillEntry]
    jd_skills: List[SkillEntry]
    skill_gaps: List[SkillGap]
    learning_path: List[str]
    resources: Dict[str, List[str]]
    reasoning: Dict[str, str]
