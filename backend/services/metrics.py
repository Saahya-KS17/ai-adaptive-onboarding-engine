"""
Metrics Engine
==============

Computes simple, deterministic metrics to evaluate the quality
and efficiency of the analysis pipeline output.

No LLMs, no external APIs — pure arithmetic.
"""

from typing import Dict, List


def compute_metrics(
    resume_skills: List[Dict],
    jd_skills: List[Dict],
    gaps: List[Dict],
    path: List[str],
) -> Dict:
    """Compute performance metrics for the analysis output.

    Args:
        resume_skills: Extracted skills from the resume.
        jd_skills:     Required skills from the job description.
        gaps:          Identified skill gaps.
        path:          Generated learning path.

    Returns:
        Dict with skills_extracted, gap_count, path_length,
        and efficiency_score.
    """
    skills_extracted = len(resume_skills)
    gap_count = len(gaps)
    path_length = len(path)

    # Efficiency: lower path_length relative to total skills = better
    denominator = gap_count + skills_extracted
    efficiency_score = 1 - (path_length / max(1, denominator))
    efficiency_score = max(0.0, min(1.0, efficiency_score))

    return {
        "skills_extracted": skills_extracted,
        "gap_count": gap_count,
        "path_length": path_length,
        "efficiency_score": round(efficiency_score, 3),
    }
