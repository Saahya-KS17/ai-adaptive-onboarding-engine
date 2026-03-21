"""
Gap Analysis Service
====================

Compares resume skills against job-description skills and produces a
list of gaps — skills the candidate is missing or under-leveled in.

Current implementation:  returns MOCK gap data.

──────────────────────────────────────────────────────────
FUTURE INTEGRATION NOTES
──────────────────────────────────────────────────────────
• Implement a proper set-difference and level-comparison algorithm.
• Optionally model skills as a directed graph where pre-requisite
  relationships influence gap severity (e.g. missing "Linear Algebra"
  amplifies the gap for "Deep Learning").
• Weight gaps by importance signals from the JD (required vs. nice-
  to-have).
"""

from typing import List, Dict


def compute_gaps(
    resume_skills: List[Dict],
    jd_skills: List[Dict],
) -> List[Dict]:
    """Compute skill gaps between candidate and job requirements.

    Args:
        resume_skills: Normalized skill list from the resume.
        jd_skills:     Normalized skill list from the job description.

    Returns:
        List of ``{"name": str, "gap": int}`` dicts sorted by gap
        descending.
    """
    # ── Mock implementation ──────────────────────────────────────
    resume_map = {s["name"]: s["level"] for s in resume_skills}

    gaps = []
    for jd_skill in jd_skills:
        current = resume_map.get(jd_skill["name"], 0)
        delta = jd_skill["level"] - current
        if delta > 0:
            delta = min(5, delta)
            gaps.append({"name": jd_skill["name"], "gap": delta})

    gaps.sort(key=lambda g: g["gap"], reverse=True)
    return gaps
