"""
Learning Path Generation Service
=================================

Produces an ordered list of topics a candidate should study to close
their skill gaps efficiently.

Current implementation:  returns a MOCK learning path.

──────────────────────────────────────────────────────────
FUTURE INTEGRATION NOTES
──────────────────────────────────────────────────────────
• Model skills and topics as a directed acyclic graph (DAG) where
  edges represent pre-requisite relationships.
• Use topological sort or shortest-path algorithms to produce an
  optimal learning sequence.
• Incorporate adaptive pathing: adjust the sequence based on the
  learner's progress and assessment results over time.
• Consider reinforcement-learning approaches for truly personalized
  path optimization.
"""

from typing import List, Dict


def generate_path(skill_gaps: List[Dict]) -> List[str]:
    """Generate an ordered learning path from identified skill gaps.

    Args:
        skill_gaps: List of ``{"name": str, "gap": int}`` dicts.

    Returns:
        Ordered list of topic / module names the learner should follow.
    """
    # ── Mock implementation ──────────────────────────────────────
    topic_map: Dict[str, List[str]] = {
        "Feature Engineering": [
            "Data Preprocessing",
            "Feature Engineering",
        ],
        "Machine Learning": [
            "Machine Learning Fundamentals",
            "Machine Learning Optimization",
        ],
        "Deep Learning": [
            "Neural Network Basics",
            "Deep Learning Architectures",
        ],
        "Python": [
            "Advanced Python Patterns",
        ],
        "Data Analysis": [
            "Exploratory Data Analysis",
        ],
    }

    path: List[str] = []
    for gap in skill_gaps:
        topics = topic_map.get(gap["name"], [f"{gap['name']} Deep-Dive"])
        for t in topics:
            if t not in path:
                path.append(t)
    return path
