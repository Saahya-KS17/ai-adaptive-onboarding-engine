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


class MetricSummary(BaseModel):
    """Simple, deterministic metrics quantifying the analysis output."""
    skills_extracted: int
    gap_count: int
    path_length: int
    efficiency_score: float


class AnalysisResponse(BaseModel):
    """Top-level response returned by POST /analyze."""
    resume_skills: List[SkillEntry]
    jd_skills: List[SkillEntry]
    skill_gaps: List[SkillGap]
    learning_path: List[str]
    resources: Dict[str, List[str]]
    reasoning: Dict[str, str]
    metrics: Optional[MetricSummary] = None

