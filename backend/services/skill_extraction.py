import json
import os
import re
import time
from typing import Dict, List, Optional, Union
import requests

GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
DEFAULT_MODEL = "llama-3.3-70b-versatile"
BACKUP_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct"

def _extract_json_object(raw_text: str) -> Optional[Dict]:
    """Extract first JSON object from LLM output."""
    if not raw_text:
        return None
    cleaned = raw_text.strip()
    # Remove markdown blocks
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    # Try direct JSON parse
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except Exception:
        pass
    # Extract JSON from text
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start == -1 or end == -1 or end <= start:
        return None
    try:
        json_str = str(cleaned)[start : end + 1]
        parsed = json.loads(json_str)
        if isinstance(parsed, dict):
            return parsed
    except Exception:
        return None
    return None

def extract_skills(text: str, source: str) -> List[Dict[str, Union[int, str]]]:
    """Extract skills + levels using Groq with production-hardened logic."""
    
    # ── Mock Mode ────────────────────────────────────────────────
    if os.getenv("MOCK_AI") == "true":
        print(f"🛠️ MOCK MODE ENABLED for {source}")
        return [
            {"name": "Python", "level": 3},
            {"name": "React", "level": 2},
            {"name": "Node.js", "level": 2},
            {"name": "Machine Learning", "level": 1},
            {"name": "Git", "level": 3},
            {"name": "Linux", "level": 2}
        ]

    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        print("❌ GROQ API KEY NOT FOUND")
        return []

    if not text or not text.strip():
        return []

    # ── Strict Token Management ──────────────────────────────────
    # Hard-trim to 3,500 characters to stay within safe range of 12K TPM
    safe_text = str(text)[:3500]
    text = safe_text

    system_prompt = (
        "You are an expert technical recruiter. Extract technical skills from the provided text.\n"
        "Return a JSON object where keys are skill names and values are proficiency levels.\n"
        "Use this strict 5-level rubric:\n"
        "1: Beginner (foundational knowledge)\n"
        "2: Novice (basic implementation ability)\n"
        "3: Intermediate (working knowledge)\n"
        "4: Advanced (mastery/production experience)\n"
        "5: Expert (architecture-level mastery)\n"
        "Return EXCLUSIVELY a JSON object. No extra text."
    )

    user_message = f"Extract skills from this {source} text:\n\n{text}"

    def call_groq(model_name: str) -> Optional[Dict]:
        payload = {
            "model": model_name,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message},
            ],
            "temperature": 0,
            "max_tokens": 1024,
            "response_format": {"type": "json_object"}
        }
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        }
        try:
            print(f"🚀 Calling Groq ({model_name})...")
            response = requests.post(GROQ_ENDPOINT, headers=headers, json=payload, timeout=30)
            if response.status_code == 429:
                return {"error": "rate_limit"}
            response.raise_for_status()
            return response.json()
        except Exception as e:
            print(f"❌ GROQ API ERROR ({model_name}):", str(e))
            return None

    # ── Model Hierarchy & Retry Logic ─────────────────────────────
    body = call_groq(DEFAULT_MODEL)
    
    if body and body.get("error") == "rate_limit":
        print(f"⚠️ RATE LIMIT (429) on {DEFAULT_MODEL}. Retrying with {BACKUP_MODEL} in 2s...")
        time.sleep(2)
        body = call_groq(BACKUP_MODEL)

    if not body or "choices" not in body:
        print("❌ NO RESULTS FROM LLM")
        return []

    try:
        if body is None: return [] # Redundant but helps some linters
        choices = body.get("choices", [])
        if not choices: return []
        raw_content = choices[0]["message"]["content"]
        data = _extract_json_object(raw_content)
    except Exception as e:
        print("❌ RESPONSE PARSE ERROR:", str(e))
        return []

    if not data:
        print("❌ JSON EXTRACTION FAILED")
        return []

    # ── Cleanup & Formatting ──────────────────────────────────────
    normalized: List[Dict[str, Union[int, str]]] = []
    seen = set()
    for k, v in data.items():
        name = str(k).strip()
        if not name or name.lower() in seen: continue
        
        level = 1
        if isinstance(v, int):
            level = v
        elif isinstance(v, str):
            if v.isdigit(): level = int(v)
            elif "begin" in v.lower(): level = 1
            elif "novice" in v.lower(): level = 2
            elif "inter" in v.lower(): level = 3
            elif "adv" in v.lower(): level = 4
            elif "expert" in v.lower(): level = 5
        
        # Clamp levels to rubric range [1, 5]
        level = max(1, min(5, level))

        normalized.append({"name": name, "level": level})
        seen.add(name.lower())

    print(f"✅ FINAL SKILLS ({source}): {normalized}")
    return normalized