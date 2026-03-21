from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
import random

router = APIRouter()

class ProgressRequest(BaseModel):
    skill: str
    action: str  # "get_quiz" or "submit_quiz"
    prev_score: float = 0.5
    quiz_score: Optional[float] = None

@router.post("/progress")
def process_progress(req: ProgressRequest):
    """
    Lightweight Adaptive Learning Loop.
    Generates a quick quiz to test skill retention, or scores submitted answers.
    """
    if req.action == "get_quiz":
        skill_lower = req.skill.lower()
        
        QUIZZES = {
            "docker": [
                {"question": "What is the primary function of a Dockerfile?", "options": ["Define cloud networking firewall rules", "List instructions to build a container image", "Manage multiple kubernetes clusters scale"], "answer": 1},
                {"question": "Which command is used to launch a new container from an image?", "options": ["docker run", "docker start", "docker launch"], "answer": 0}
            ],
            "python": [
                {"question": "Which of these is a built-in Python data structure?", "options": ["LinkedMap", "Dictionary", "Vector"], "answer": 1},
                {"question": "How do you properly define a function in Python?", "options": ["function myFunc():", "create myFunc():", "def myFunc():"], "answer": 2}
            ],
            "aws": [
                {"question": "Which AWS service is used for scalable object storage?", "options": ["Amazon S3", "Amazon EC2", "AWS Lambda"], "answer": 0},
                {"question": "What does IAM stand for in AWS?", "options": ["Instance & Access Management", "Identity and Access Management", "Internal Automation Module"], "answer": 1}
            ],
            "react": [
                {"question": "Which hook is used to manage side-effects in functional components?", "options": ["useState", "useEffect", "useContext"], "answer": 1},
                {"question": "How does React primarily update the DOM effectively?", "options": ["By updating the Virtual DOM first", "By directly manipulating the browser AST", "By using jQuery methods underneath"], "answer": 0}
            ],
            "system design": [
                {"question": "What is the main purpose of putting a Load Balancer in front of servers?", "options": ["To encrypt all incoming traffic automatically", "To distribute incoming network traffic across multiple servers", "To serve as a persistent file storage layer"], "answer": 1},
                {"question": "Which database type generally offers better horizontal scaling out-of-the-box?", "options": ["Relational (SQL)", "NoSQL", "In-Memory Caches only"], "answer": 1}
            ],
            "ci/cd": [
                {"question": "What does 'CI' stand for in modern dev workflows?", "options": ["Continuous Integration", "Code Isolation", "Cluster Initialization"], "answer": 0},
                {"question": "Which tool is typically used to define CI/CD pipelines?", "options": ["GitHub Actions / Jenkins", "Webpack", "Redis"], "answer": 0}
            ],
            "kubernetes": [
                {"question": "What is the smallest deployable computing unit in Kubernetes?", "options": ["Container", "Pod", "Node"], "answer": 1},
                {"question": "Which component manages the state of the cluster?", "options": ["Kubelet", "Control Plane / api-server", "Kube-proxy"], "answer": 1}
            ],
            "typescript": [
                {"question": "Which keyword is used to define the shape of an object in TypeScript?", "options": ["interface", "shape", "struct"], "answer": 0},
                {"question": "Does TypeScript run natively in the browser?", "options": ["Yes, modern browsers natively execute .ts", "No, it must be compiled into JavaScript first", "Only in Chrome"], "answer": 1}
            ],
            "testing": [
                {"question": "What does TDD primarily stand for?", "options": ["Technical Deployment Design", "Test-Driven Development", "Targeted Debugging Data"], "answer": 1},
                {"question": "Which of these is a popular JavaScript testing framework?", "options": ["Jest", "PyTest", "JUnit"], "answer": 0}
            ]
        }
        
        default_quiz = [
            {
                "question": f"Which of these best describes a core concept of {req.skill}?",
                "options": [
                    "It is a completely proprietary cloud hardware",
                    "It solves critical architectural or domain-specific challenges",
                    "It primarily renders static frontend styles exclusively"
                ],
                "answer": 1
            },
            {
                "question": f"In a modern application architecture, where does {req.skill} generally provide the most value?",
                "options": [
                    "Strictly executing inside the browser DOM",
                    "Where its specific tooling or logic is designed to integrate",
                    "Only on bare-metal database servers"
                ],
                "answer": 1
            }
        ]
        
        return {
            "quiz": QUIZZES.get(skill_lower, default_quiz)
        }
    elif req.action == "submit_quiz":
        # new_score = (prev_score * 0.7) + (quiz_score * 0.3)
        qs = req.quiz_score if req.quiz_score is not None else 0.5
        new_score = round((req.prev_score * 0.7) + (qs * 0.3), 2)
        passed = new_score >= 0.65
        return {
            "new_score": new_score,
            "passed": passed,
            "message": "Proficiency covered!" if passed else "Please review the resources again."
        }
    return {"error": "Invalid action"}
