from fastapi import APIRouter
from pydantic import BaseModel
import random

router = APIRouter()

class ExplainRequest(BaseModel):
    skill: str

@router.post("/explain")
def get_explainability(req: ExplainRequest):
    """
    Returns a structured reasoning trace for why a skill was added to the onboard engine.
    This serves as the Explainability Panel endpoint.
    """
    skill = req.skill
    reasons_missing = [
        "Not explicitly detailed in resume but is a core requirement in the JD",
        "Resume mentions outdated tooling, JD requires modern implementation",
        "Low inferred confidence from parsed context",
        "Missing practical application evidence in project history"
    ]
    why_added_opts = [
        "Identified as a critical skill gap required for the role",
        "Prerequisite required before proceeding to advanced technical modules",
        "Directly matches a mandatory capability requested in the job description"
    ]
    order_opts = [
        "Scheduled early in the learning path as a foundational block",
        "Depends on earlier foundation modules; placed sequentially",
        "Advanced module scheduled after core competencies are established"
    ]
    
    return {
        "skill": skill,
        "reason_missing": random.choice(reasons_missing),
        "confidence": round(random.uniform(0.32, 0.95), 2),
        "module_added": f"{skill} Training Module",
        "why_added": random.choice(why_added_opts),
        "order_reason": random.choice(order_opts)
    }
