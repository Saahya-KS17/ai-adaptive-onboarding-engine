"""
Resource Mapping Service
========================

Maps each skill gap to a curated list of learning resources loaded from
a local JSON dataset (``data/resources.json``).

Deterministic, zero-LLM, zero-API implementation.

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

import json
import os
from typing import List, Dict

# ── Dataset path (relative to this file) ─────────────────────────
_DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "resources.json")


def _load_catalogue() -> Dict[str, List[str]]:
    """Safely load the curated resources JSON file.

    Returns a dict mapping *lowercased* skill names to resource lists.
    If the file is missing or malformed, returns an empty dict so the
    service degrades gracefully instead of crashing.
    """
    try:
        with open(_DATA_PATH, "r", encoding="utf-8") as f:
            raw: Dict[str, List[str]] = json.load(f)
        # Build a lowercase-keyed lookup for case-insensitive matching
        return {k.lower(): v for k, v in raw.items()}
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


# Load once at module import time (lightweight, no side-effects)
_CATALOGUE = _load_catalogue()


def map_resources(skill_gaps: List[Dict]) -> Dict[str, List[str]]:
    """Return learning resources for each identified skill gap.

    Args:
        skill_gaps: List of ``{"name": str, "gap": int}`` dicts.

    Returns:
        Dict mapping skill names to lists of resource descriptions.
    """
    resources: Dict[str, List[str]] = {}
    for gap in skill_gaps:
        name = gap["name"]
        matched = _CATALOGUE.get(name.lower())
        
        if matched:
            resources[name] = matched
        else:
            # Smart Fallback: Generate a direct search link to a learning platform
            # Encode spaces for URL
            query = name.replace(" ", "+")
            resources[name] = [
                f"Explore '{name}' courses on Coursera",
                f"https://www.coursera.org/search?query={query}",
                f"Find {name} tutorials on YouTube"
            ]
    return resources
