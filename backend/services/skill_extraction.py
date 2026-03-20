"""
Skill Extraction Service
========================

Extracts skills and proficiency levels from raw text (resume or job
description).

Current implementation:  returns MOCK data for development purposes.

──────────────────────────────────────────────────────────
FUTURE INTEGRATION NOTES
──────────────────────────────────────────────────────────
• Plug in an LLM (e.g. GPT-4, Gemini, or a fine-tuned model) to
  perform named-entity recognition and proficiency scoring on the
  raw text.
• Alternatively, use a domain-specific taxonomy / ontology (ESCO,
  O*NET) to match skills.
• This function's signature stays the same — callers should not need
  to change when the implementation is swapped.
"""

from typing import List, Dict


def extract_skills(text: str, source: str = "resume") -> List[Dict]:
    """Extract skills from raw text.

    Args:
        text:   The full text of a resume or job description.
        source: Either ``'resume'`` or ``'jd'`` — used to vary mock
                data and, in the future, to select the appropriate
                extraction prompt / model.

    Returns:
        A list of dicts with keys ``name`` (str) and ``level`` (int 1-5).
    """
    # ── Mock implementation ──────────────────────────────────────
    if source == "resume":
        return [
            {"name": "Python", "level": 2},
            {"name": "Machine Learning", "level": 1},
            {"name": "Data Analysis", "level": 2},
            {"name": "SQL", "level": 3},
            {"name": "Statistics", "level": 2},
        ]
    return [
        {"name": "Python", "level": 3},
        {"name": "Feature Engineering", "level": 2},
        {"name": "Machine Learning", "level": 3},
        {"name": "Deep Learning", "level": 2},
        {"name": "Data Analysis", "level": 3},
        {"name": "SQL", "level": 3},
    ]
