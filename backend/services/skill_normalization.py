"""
Skill Normalization Service
============================

Normalizes and deduplicates skill names using embedding-based similarity.
Uses sentence-transformers to map similar skills to a canonical form.
"""

from typing import List, Dict
import logging

try:
    from sentence_transformers import SentenceTransformer, util
    import torch
    MODEL_AVAILABLE = True
except ImportError:
    MODEL_AVAILABLE = False

# Initialize logger
logger = logging.getLogger(__name__)

# Canonical skills list
CANONICAL_SKILLS = [
    "Python",
    "Java",
    "C++",
    "Machine Learning",
    "Deep Learning",
    "Data Structures",
    "Algorithms",
    "Database Management Systems",
    "Operating Systems",
    "Object-Oriented Programming",
    "React",
    "Node.js",
    "MongoDB",
    "Git",
    "Linux"
]

# Alias map for common abbreviations
ALIAS_MAP = {
    "ml": "Machine Learning",
    "dl": "Deep Learning",
    "dbms": "Database Management Systems",
    "os": "Operating Systems",
    "oop": "Object-Oriented Programming",
    "databases": "Database Management Systems"
}

# Global model instance to avoid reloading every time
_model = None
_canonical_embeddings = None

def get_model():
    """Load and return the embedding model and canonical embeddings."""
    global _model, _canonical_embeddings
    if _model is None and MODEL_AVAILABLE:
        try:
            _model = SentenceTransformer("all-MiniLM-L6-v2")
            _canonical_embeddings = _model.encode(CANONICAL_SKILLS, convert_to_tensor=True)
        except Exception as e:
            logger.error(f"Failed to load sentence-transformer model: {e}")
            return None, None
    return _model, _canonical_embeddings

def normalize_skills(skills: List[Dict]) -> List[Dict]:
    """Return a normalized and deduplicated copy of the skill list.

    Elite Normalization logic:
    1. Check ALIAS_MAP first (case-insensitive).
    2. If no alias match, use Batch Processing for embedding normalization:
       - All remaining skills are encoded in a single model call.
       - Compare against CANONICAL_SKILLS using cosine similarity.
       - Map to canonical if similarity score > 0.65.
    3. Fallback to the original skill name if similarity < 0.65.
    4. Deduplicate entries keeping the highest level for any duplicate skill.

    Args:
        skills: List of {"name": str, "level": int} dicts.

    Returns:
        Normalized and deduplicated skill list.
        If embedding fails or model is unavailable, returns input unchanged.
    """
    if not skills:
        return []

    model, canonical_embeddings = get_model()
    if model is None:
        return skills

    try:
        normalized_skills_map = {}
        to_embed_entries = []

        # Step 1: Alias Check and categorization
        for skill_entry in skills:
            original_name = skill_entry.get("name", "")
            level = skill_entry.get("level", 0)

            if not original_name:
                continue

            alias_match = ALIAS_MAP.get(original_name.lower())
            if alias_match:
                # Deduplication: Keep highest level
                if alias_match in normalized_skills_map:
                    normalized_skills_map[alias_match]["level"] = max(
                        normalized_skills_map[alias_match]["level"], level
                    )
                else:
                    normalized_skills_map[alias_match] = {"name": alias_match, "level": level}
            else:
                to_embed_entries.append({"name": original_name, "level": level})

        # Step 2: Batch Processing for remaining skills
        if to_embed_entries:
            names_to_embed = [entry["name"] for entry in to_embed_entries]
            skill_embeddings = model.encode(names_to_embed, convert_to_tensor=True)
            
            # Compute cosine similarity for the batch
            # util.cos_sim handles batch vs batch (N, D) vs (M, D) -> (N, M)
            cosine_scores_batch = util.cos_sim(skill_embeddings, canonical_embeddings)

            for i, entry in enumerate(to_embed_entries):
                scores = cosine_scores_batch[i]
                best_match_idx = torch.argmax(scores).item()
                best_score = scores[best_match_idx].item()

                if best_score > 0.65:
                    normalized_name = CANONICAL_SKILLS[best_match_idx]
                else:
                    normalized_name = entry["name"]

                # Deduplication: Keep highest level
                if normalized_name in normalized_skills_map:
                    normalized_skills_map[normalized_name]["level"] = max(
                        normalized_skills_map[normalized_name]["level"], entry["level"]
                    )
                else:
                    normalized_skills_map[normalized_name] = {"name": normalized_name, "level": entry["level"]}

        return list(normalized_skills_map.values())

    except Exception as e:
        logger.error(f"Error during elite skill normalization: {e}")
        return skills
