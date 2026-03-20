"""
Analysis Pipeline Orchestrator
==============================

Coordinates the full analysis flow by calling each service module in
sequence and assembling the final ``AnalysisResponse``.

Intentionally thin — all domain logic lives in the individual service
modules so they can be developed, tested, and replaced independently.
"""

from typing import Dict, List

from services.skill_extraction import extract_skills
from services.skill_normalization import normalize_skills
from services.gap_analysis import compute_gaps
from services.path_generation import generate_path
from services.resource_mapping import map_resources


def run_analysis(resume_text: str, jd_text: str) -> Dict:
    """Execute the full analysis pipeline.

    Args:
        resume_text: Plain text extracted from the candidate's resume.
        jd_text:     Plain text extracted from the job description.

    Returns:
        Dict matching the ``AnalysisResponse`` schema.
    """
    # Step 1 — Extract raw skills
    raw_resume_skills = extract_skills(resume_text, source="resume")
    raw_jd_skills = extract_skills(jd_text, source="jd")

    # Step 2 — Normalize / deduplicate
    resume_skills = normalize_skills(raw_resume_skills)
    jd_skills = normalize_skills(raw_jd_skills)

    # Step 3 — Gap analysis
    skill_gaps = compute_gaps(resume_skills, jd_skills)

    # Step 4 — Generate learning path
    learning_path = generate_path(skill_gaps)

    # Step 5 — Map resources
    resources = map_resources(skill_gaps)

    # Step 6 — Build reasoning (placeholder)
    reasoning = _build_reasoning(skill_gaps)

    return {
        "resume_skills": resume_skills,
        "jd_skills": jd_skills,
        "skill_gaps": skill_gaps,
        "learning_path": learning_path,
        "resources": resources,
        "reasoning": reasoning,
    }


def _build_reasoning(skill_gaps: List[Dict]) -> Dict[str, str]:
    """Generate reasoning explanations for each skill gap.

    Future:  delegate to an LLM-powered reasoning module that references
    the original resume and JD text for contextual explanations.
    """
    templates = {
        "Feature Engineering": (
            "This skill is absent from your resume but explicitly required "
            "in the job description. It is a critical component of the ML "
            "pipeline for this role."
        ),
        "Machine Learning": (
            "Your current proficiency is below the role's requirement. "
            "Strengthening ML fundamentals and optimization techniques "
            "will close this gap."
        ),
        "Deep Learning": (
            "The role requires working knowledge of deep learning "
            "architectures. Building on your ML foundation, you should "
            "focus on neural network design and training."
        ),
        "Python": (
            "A higher Python proficiency is expected. Focus on advanced "
            "patterns, package design, and performance optimization."
        ),
        "Data Analysis": (
            "Deepening your analytical skills with larger datasets and "
            "more complex EDA workflows will align you with the role."
        ),
    }
    reasoning: Dict[str, str] = {}
    for gap in skill_gaps:
        name = gap["name"]
        reasoning[name] = templates.get(
            name,
            f"A gap of {gap['gap']} level(s) was identified for '{name}'. "
            f"Further study is recommended."
        )
    return reasoning
