"""
Learning Path Generation Service
=================================

Generates a structured, dependency-aware learning path using a skill
dependency graph and depth-first traversal.

Graph-based approach:
    Skills are modelled as nodes in a directed acyclic graph (DAG).
    Edges represent prerequisite relationships (e.g. "Machine Learning"
    depends on "Python", "Statistics", and "Data Preprocessing").

Dependency resolution:
    For every skill gap, a depth-first search (DFS) recursively collects
    all transitive prerequisites before appending the skill itself,
    guaranteeing that foundational topics always appear earlier in the
    output list.

Ordering logic:
    1. Skill gaps are processed in descending order of gap severity so
       the most critical deficiencies are addressed first.
    2. Within each skill's dependency chain, prerequisites are emitted
       in DFS order (deepest first).
    3. A global ``visited`` set prevents duplicates across all chains.

Fallback:
    Skills absent from the dependency graph are included directly.
    If any error occurs, a simple flat list of gap skill names is
    returned (matching original behaviour).
"""

from typing import List, Dict, Optional, Set
import logging

logger = logging.getLogger(__name__)

# ── Skill Dependency Graph ───────────────────────────────────────
SKILL_DEPENDENCIES: Dict[str, List[str]] = {
    "Machine Learning": ["Python", "Statistics", "Data Preprocessing"],
    "Deep Learning": ["Machine Learning"],
    "Data Structures": [],
    "Algorithms": ["Data Structures"],
    "Database Management Systems": [],
    "Operating Systems": [],
    "Object-Oriented Programming": [],
    "Statistics": [],
    "Data Preprocessing": ["Python"],
    "Feature Engineering": ["Data Preprocessing"],
    "Python": [],
    "React": [],
    "Node.js": [],
    "Git": [],
    "Linux": [],
}


def _resolve_dependencies(
    skill: str,
    graph: Dict[str, List[str]],
    visited: Set[str],
    path: List[str],
    user_skills: Optional[Set[str]] = None,
) -> None:
    """Recursively resolve prerequisites via DFS and append to *path*.

    Args:
        skill:       The skill whose dependencies should be resolved.
        graph:       The dependency graph mapping skill → prerequisites.
        visited:     Set of skills already added (avoids duplicates).
        path:        Accumulator list built in dependency-first order.
        user_skills: Skills the user already knows — these are skipped.
    """
    if skill in visited:
        return

    # Skip skills the user already possesses
    if user_skills and skill in user_skills:
        visited.add(skill)
        return

    # Resolve prerequisites first (depth-first, sorted for stability)
    for prerequisite in sorted(graph.get(skill, [])):
        _resolve_dependencies(prerequisite, graph, visited, path, user_skills)

    # Mark visited and append
    visited.add(skill)
    path.append(skill)


def generate_path(
    skill_gaps: List[Dict],
    user_skills: Optional[Set[str]] = None,
) -> List[str]:
    """Generate an ordered learning path from identified skill gaps.

    Uses a dependency graph to ensure prerequisites appear before the
    skills that require them.  Gaps with higher severity are processed
    first so the most important deficiencies are addressed earliest.

    Adaptive behaviour:
        If *user_skills* is provided, any skill the user already knows
        is excluded from the path (including when it appears as a
        prerequisite of another skill).

    Args:
        skill_gaps:  List of ``{"name": str, "gap": int}`` dicts.
        user_skills: Optional set of skill names the user already has.

    Returns:
        Ordered list of topic / module names the learner should follow.
        Prerequisites precede their dependent skills.
    """
    if not skill_gaps:
        return []

    try:
        # Sort by gap severity (highest first) to preserve importance
        sorted_gaps = sorted(skill_gaps, key=lambda g: g.get("gap", 0), reverse=True)

        path: List[str] = []
        visited: Set[str] = set()

        for gap in sorted_gaps:
            skill_name = gap.get("name", "")
            if not skill_name:
                continue
            _resolve_dependencies(
                skill_name, SKILL_DEPENDENCIES, visited, path, user_skills
            )

        return path

    except Exception as e:
        logger.error(f"Error during path generation: {e}")
        # Fallback: return simple list of gap skill names
        return [g["name"] for g in skill_gaps if g.get("name")]
