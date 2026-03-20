# AI Adaptive Onboarding Engine

> Skill-gap analysis & dependency-aware roadmap generation.

Upload a **Resume** and a **Job Description**. The engine extracts skills from both, computes the exact gap, and generates a **topologically sorted learning path** — foundational skills first, advanced skills after.

---

## How It Works

```
Resume + JD (PDF)
       ↓
1. Skill Extraction          → Groq LLM (LLaMA 3.3-70b)
       ↓
2. Skill Normalization        → sentence-transformers (cosine similarity)
       ↓
3. Gap Analysis               → Deterministic delta computation
       ↓
4. Learning Path Generation   → DAG + DFS topological sort
       ↓
5. Resource Mapping           → Local JSON dataset + smart fallbacks
       ↓
6. Reasoning Trace            → LLM-generated (12-word explanations)
       ↓
7. Metrics Engine             → Efficiency scoring (deterministic)
       ↓
8. Dashboard                  → React 19 + Recharts
```

### Key Technical Details

| Step | What It Does | How |
|------|-------------|-----|
| **Skill Extraction** | Parses unstructured text into `{name, level}` pairs | Groq API with structured JSON prompts, `temperature=0` |
| **Normalization** | Deduplicates "React" / "React.js" / "ReactJS" | `all-MiniLM-L6-v2` embeddings, cosine similarity > 0.8 |
| **Gap Analysis** | Computes `gap = required_level - current_level` | Pure arithmetic, categorized into Critical/Moderate/Minor |
| **Path Generation** | Orders learning sequence by prerequisites | Directed Acyclic Graph traversed via DFS |
| **Resource Mapping** | Maps each gap to curated learning resources | 60+ skills in `data/resources.json`, Coursera/YouTube fallbacks |
| **Reasoning Trace** | Explains *why* each gap matters for the role | Groq LLM, capped at 12 words, with curated fallback templates |
| **Metrics Engine** | Quantifies extraction quality and path efficiency | `efficiency_score = 1 - (path_length / (gaps + skills))` |

---

## Setup

### Prerequisites

- Python 3.10+
- Node.js 18+
- Groq API key ([console.groq.com](https://console.groq.com))

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
```

Create `.env` in the **project root**:

```
GROQ_API_KEY=your_key_here
```

Start:

```bash
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open: **http://localhost:5173**

---

## Mock Mode (No Backend Required)

For UI development and demos — no API key, no backend, no network calls:

```
http://localhost:5173/?mock=true
```

Returns a realistic payload with 15 resume skills, 9 gaps, full learning path, curated resources, LLM-quality reasoning, and metrics. Upload any two files and click "Run Analysis".

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Charts | Recharts |
| Backend | FastAPI, Uvicorn |
| LLM | Groq (LLaMA 3.3-70b-versatile) |
| Embeddings | sentence-transformers (all-MiniLM-L6-v2) |
| ML Runtime | PyTorch |

---

## Project Structure

```
├── backend/
│   ├── main.py                    # FastAPI entry point + CORS
│   ├── routes/analyze.py          # POST /analyze endpoint
│   ├── services/
│   │   ├── skill_extraction.py    # LLM-powered skill parsing
│   │   ├── skill_normalization.py # Embedding-based deduplication
│   │   ├── gap_analysis.py        # Skill delta computation
│   │   ├── path_generation.py     # DAG + DFS learning path
│   │   ├── resource_mapping.py    # JSON dataset + smart fallbacks
│   │   ├── pipeline.py            # Orchestrates all services
│   │   └── metrics.py             # Efficiency scoring
│   ├── models/schemas.py          # Pydantic request/response models
│   ├── utils/pdf_extractor.py     # PDF → text
│   └── data/resources.json        # Curated resource dataset (60+ skills)
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Main layout + tab routing
│   │   ├── api.js                 # API client + mock mode
│   │   └── components/
│   │       ├── UploadPanel.jsx    # File upload UI
│   │       ├── DashboardSummary.jsx # Readiness score + metrics
│   │       ├── GapAnalysis.jsx    # Gap severity cards
│   │       ├── SkillChart.jsx     # Radar/bar chart comparison
│   │       ├── LearningPath.jsx   # Curriculum roadmap
│   │       └── ReasoningTrace.jsx # LLM reasoning display
│   └── index.css                  # Design system (Obsidian theme)
└── docker-compose.yml
```

---

## API

### `POST /analyze`

**Input:** `multipart/form-data` with `resume` (PDF) and `jd` (PDF/TXT)

**Output:**

```json
{
  "resume_skills": [{ "name": "Python", "level": 3 }],
  "jd_skills": [{ "name": "Docker", "level": 3 }],
  "skill_gaps": [{ "name": "Docker", "gap": 3 }],
  "learning_path": ["Docker", "AWS", "System Design"],
  "resources": { "Docker": ["Docker Deep Dive", "..."] },
  "reasoning": { "Docker": "Essential for containerized deployment" },
  "metrics": {
    "skills_extracted": 15,
    "gap_count": 9,
    "path_length": 9,
    "efficiency_score": 0.625
  }
}
```

---

## What Makes This Different

- **Not an LLM wrapper** — combines LLM extraction with deterministic graph algorithms
- **Dependency-aware** — learns Python before Machine Learning, not the other way around
- **Explainable** — every gap comes with a reason, every path step has a rationale
- **Resilient** — graceful fallbacks at every stage (LLM down → static templates, skill not in dataset → search links)
- **Modular** — swap any service independently without touching the rest

---

## Future Scope

- **Dynamic Dependency Graphs**: Generating context-aware DAGs directly from LLM inferences for niche fields.
- **Portfolio-driven Roadmaps**: Linking skill gaps to specific hands-on project ideas and open-source contributions.
- **Automated Skill Validation**: LLM-generated quizzes and verification steps at the end of every curriculum node.
- **RAG for Resource Mapping**: Integrating vector search to query live course documentation and academic indices.
- **Advanced Document Parsing**: Transitioning to OCR-based extractors for high-fidelity multi-column PDF support.