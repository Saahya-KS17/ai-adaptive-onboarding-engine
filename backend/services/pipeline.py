"""
Analysis Pipeline Orchestrator
==============================

Coordinates the full analysis flow by calling each service module in
sequence and assembling the final ``AnalysisResponse``.

Intentionally thin — all domain logic lives in the individual service
modules so they can be developed, tested, and replaced independently.
"""

from typing import Dict, List

from services.skill_extraction import extract_skills
from services.skill_normalization import normalize_skills
from services.gap_analysis import compute_gaps
from services.path_generation import generate_path
from services.resource_mapping import map_resources
from services.metrics import compute_metrics


def run_analysis(resume_text: str, jd_text: str) -> Dict:
    """Execute the full analysis pipeline.

    Args:
        resume_text: Plain text extracted from the candidate's resume.
        jd_text:     Plain text extracted from the job description.

    Returns:
        Dict matching the ``AnalysisResponse`` schema.
    """
    # Step 1 — Extract raw skills
    raw_resume_skills = extract_skills(resume_text, source="resume")
    raw_jd_skills = extract_skills(jd_text, source="jd")

    # Step 2 — Normalize / deduplicate
    resume_skills = normalize_skills(raw_resume_skills)
    jd_skills = normalize_skills(raw_jd_skills)

    # Step 3 — Gap analysis
    skill_gaps = compute_gaps(resume_skills, jd_skills)

    # Step 4 — Generate learning path
    learning_path = generate_path(skill_gaps)

    # Step 5 — Map resources
    resources = map_resources(skill_gaps)

    # Step 6 — Build reasoning (LLM-powered with static fallback)
    reasoning = _build_reasoning(skill_gaps, jd_text)

    # Step 7 — Compute metrics
    metrics = compute_metrics(resume_skills, jd_skills, skill_gaps, learning_path)

    return {
        "resume_skills": resume_skills,
        "jd_skills": jd_skills,
        "skill_gaps": skill_gaps,
        "learning_path": learning_path,
        "resources": resources,
        "reasoning": reasoning,
        "metrics": metrics,
    }


def _build_reasoning(skill_gaps: List[Dict], jd_text: str = "") -> Dict[str, str]:
    """Generate short reasoning explanations for each skill gap using Groq LLM.

    Falls back to static templates if the API call fails.
    """
    skill_names = [g["name"] for g in skill_gaps]
    if not skill_names:
        return {}

    # ── Try LLM-powered reasoning ────────────────────────────────
    try:
        reasoning = _groq_reasoning(skill_names, jd_text)
        if reasoning:
            return reasoning
    except Exception as e:
        print(f"⚠️ Groq reasoning failed ({e}), using static fallback.")

    # ── Static fallback ──────────────────────────────────────────
    return _static_reasoning(skill_gaps)


def _groq_reasoning(skill_names: List[str], jd_text: str = "") -> Dict[str, str]:
    """Call Groq API to generate one-sentence reasoning per skill."""
    import json
    import os
    import requests

    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        print("⚠️ GROQ_API_KEY not set, skipping LLM reasoning.")
        return {}

    skills_list = ", ".join(skill_names)
    jd_context = f"\nJob Description context: {jd_text[:1500]}" if jd_text else ""

    prompt = (
        f"For each of these missing skills: [{skills_list}]{jd_context}\n\n"
        "Return a JSON object where each key is the EXACT skill name and each value "
        "is a single sentence (under 12 words) explaining why it matters for "
        "the role. No markdown, no bullet points, plain text only.\n\n"
        "Example format:\n"
        '{"System Design": "Needed for designing scalable distributed systems", '
        '"Testing": "Ensures code reliability and reduces production bugs"}'
    )

    payload = {
        "model": "llama-3.3-70b-versatile",
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are a concise career advisor. You output ONLY valid JSON. "
                    "Each value must be under 12 words. No markdown."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        "temperature": 0,
        "max_tokens": 500,
        "response_format": {"type": "json_object"},
    }

    print("🧠 Calling Groq for reasoning traces...")
    resp = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        json=payload,
        timeout=15,
    )

    if resp.status_code != 200:
        print(f"⚠️ Groq reasoning returned {resp.status_code}: {resp.text[:300]}")
        return {}

    raw = resp.json().get("choices", [{}])[0].get("message", {}).get("content", "")
    if not raw:
        print("⚠️ Groq returned empty reasoning content.")
        return {}

    try:
        parsed = json.loads(raw)
    except json.JSONDecodeError:
        print(f"⚠️ Groq reasoning JSON parse failed: {raw[:200]}")
        return {}

    # Validate: only keep keys that match our skill list (case-insensitive)
    lower_map = {s.lower(): s for s in skill_names}
    result: Dict[str, str] = {}
    for key, val in parsed.items():
        original = lower_map.get(key.lower())
        if original and isinstance(val, str):
            words = val.split()
            result[original] = " ".join(words[:12])

    print(f"✅ LLM reasoning generated for {len(result)}/{len(skill_names)} skills.")
    return result if result else {}


def _static_reasoning(skill_gaps: List[Dict]) -> Dict[str, str]:
    """Fallback: generate meaningful reasoning from a curated template map."""
    # Curated fallbacks for common skill categories
    _TEMPLATES: Dict[str, str] = {
        "ai": "Core to building intelligent systems for this role",
        "machine learning": "Essential for predictive modeling and data-driven decisions",
        "deep learning": "Required for advanced neural network architectures",
        "python": "Foundational language for backend and data workflows",
        "java": "Key enterprise language for scalable applications",
        "c++": "Critical for performance-intensive system programming",
        "react": "Required for building modern interactive user interfaces",
        "node.js": "Needed for server-side JavaScript development",
        "sql": "Essential for querying and managing relational databases",
        "docker": "Required for containerized deployment workflows",
        "kubernetes": "Needed for container orchestration at scale",
        "aws": "Critical for cloud infrastructure and deployment",
        "git": "Essential for version control and team collaboration",
        "data analysis": "Important for extracting insights from structured data",
        "testing": "Ensures code reliability and reduces production bugs",
        "ci/cd": "Automates build, test, and deployment pipelines",
        "system design": "Needed for designing scalable distributed architectures",
        "agile": "Important for iterative development and team workflows",
        "communication": "Vital for cross-team coordination and stakeholder clarity",
        "collaboration": "Essential for effective teamwork and project delivery",
        "problem-solving": "Core competency for debugging and technical challenges",
        "troubleshooting": "Required for diagnosing and resolving system issues",
        "automation": "Reduces manual effort and improves operational efficiency",
        "scripting": "Needed for task automation and tooling development",
        "cloud computing": "Important for modern scalable infrastructure management",
        "technical writing": "Required for clear documentation and knowledge sharing",
        "time management": "Crucial for meeting deadlines and prioritizing tasks",
        "leadership": "Important for guiding teams and driving project outcomes",
        "adaptability": "Essential for thriving in fast-changing technical environments",
        "devops": "Bridges development and operations for faster delivery",
        "data structures": "Foundational for writing efficient algorithms",
        "algorithms": "Core to solving computational problems optimally",
        "cybersecurity": "Critical for protecting systems and user data",
        "networking": "Required for understanding distributed system communication",
    }

    reasoning: Dict[str, str] = {}
    for gap in skill_gaps:
        name = gap["name"]
        template = _TEMPLATES.get(name.lower())
        if template:
            reasoning[name] = template
        else:
            reasoning[name] = f"Important for meeting role requirements in {name}"
    return reasoning


