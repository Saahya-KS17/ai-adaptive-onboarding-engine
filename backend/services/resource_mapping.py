"""
Resource Mapping Service
========================

Maps each skill gap to a curated list of learning resources (courses,
videos, articles, docs).

Current implementation:  returns STATIC resource data.

──────────────────────────────────────────────────────────
FUTURE INTEGRATION NOTES
──────────────────────────────────────────────────────────
• Replace with a RAG (Retrieval-Augmented Generation) pipeline that
  queries a vector database of indexed course catalogues, YouTube
  transcripts, documentation, etc.
• Rank results by relevance, recency, and learner reviews.
• Personalise recommendations based on the candidate's preferred
  learning style (video vs. text, project-based vs. theory).
"""

from typing import List, Dict


def map_resources(skill_gaps: List[Dict]) -> Dict[str, List[str]]:
    """Return learning resources for each identified skill gap.

    Args:
        skill_gaps: List of ``{"name": str, "gap": int}`` dicts.

    Returns:
        Dict mapping skill names to lists of resource descriptions.
    """
    # ── Mock implementation ──────────────────────────────────────
    catalogue: Dict[str, List[str]] = {
        "Feature Engineering": [
            "Feature Engineering for ML — Coursera",
            "Applied Feature Engineering — YouTube Series",
            "Kaggle Feature Engineering Micro-Course",
        ],
        "Machine Learning": [
            "Andrew Ng — Machine Learning Specialization",
            "Hands-On ML with Scikit-Learn — O'Reilly",
            "StatQuest ML Playlist — YouTube",
        ],
        "Deep Learning": [
            "Deep Learning Specialization — Coursera",
            "fast.ai Practical Deep Learning",
            "3Blue1Brown Neural Networks — YouTube",
        ],
        "Python": [
            "Fluent Python — O'Reilly",
            "Real Python Tutorials",
        ],
        "Data Analysis": [
            "Python for Data Analysis — O'Reilly",
            "Kaggle Pandas Course",
        ],
    }

    resources: Dict[str, List[str]] = {}
    for gap in skill_gaps:
        name = gap["name"]
        resources[name] = catalogue.get(name, [f"Search for '{name}' on Coursera"])
    return resources
