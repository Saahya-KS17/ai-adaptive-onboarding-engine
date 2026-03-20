"""
Skill Normalization Service
============================

Normalizes and deduplicates skill names so that ``"ML"`` and
``"Machine Learning"`` (or ``"Py"`` / ``"Python 3"``) map to the same
canonical representation.

Current implementation:  pass-through (returns skills unchanged).

──────────────────────────────────────────────────────────
FUTURE INTEGRATION NOTES
──────────────────────────────────────────────────────────
• Use an embedding model (e.g. sentence-transformers) to compute
  similarity between skill names and cluster them.
• Build or import a synonym table / skill ontology for deterministic
  normalization.
• Optionally deduplicate by merging entries whose embeddings exceed a
  cosine-similarity threshold.
"""

from typing import List, Dict


def normalize_skills(skills: List[Dict]) -> List[Dict]:
    """Return a normalized copy of the skill list.

    Args:
        skills: List of ``{"name": str, "level": int}`` dicts.

    Returns:
        Normalized skill list (same structure, potentially merged or
        renamed entries).
    """
    # ── Mock implementation — pass-through ───────────────────────
    return skills
