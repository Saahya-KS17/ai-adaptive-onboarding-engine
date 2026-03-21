const API_BASE = 'http://localhost:8000';

/**
 * Send resume and JD files to the analysis endpoint.
 *
 * @param {File} resumeFile  — candidate's resume (PDF)
 * @param {File} jdFile      — job description (PDF or TXT)
 * @returns {Promise<Object>} Structured analysis response
 */
export async function analyzeFiles(resumeFile, jdFile) {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('mock') === 'true') {
    return new Promise(resolve => {
      setTimeout(() => resolve({
        resume_skills: [
          { name: 'Python', level: 3 },
          { name: 'JavaScript', level: 3 },
          { name: 'React', level: 2 },
          { name: 'Node.js', level: 2 },
          { name: 'Git', level: 3 },
          { name: 'MongoDB', level: 2 },
          { name: 'HTML/CSS', level: 3 },
          { name: 'SQL', level: 1 },
          { name: 'Data Structures', level: 1 },
          { name: 'Algorithms', level: 1 },
          { name: 'REST APIs', level: 2 },
          { name: 'Express', level: 2 },
          { name: 'C++', level: 2 },
          { name: 'Machine Learning', level: 1 },
          { name: 'Flutter', level: 2 }
        ],
        jd_skills: [
          { name: 'Python', level: 3 },
          { name: 'React', level: 3 },
          { name: 'Docker', level: 3 },
          { name: 'AWS', level: 3 },
          { name: 'System Design', level: 3 },
          { name: 'CI/CD', level: 2 },
          { name: 'Kubernetes', level: 2 },
          { name: 'SQL', level: 2 },
          { name: 'TypeScript', level: 2 },
          { name: 'Testing', level: 2 },
          { name: 'REST APIs', level: 2 },
          { name: 'Git', level: 2 }
        ],
        skill_gaps: [
          { name: 'Docker', gap: 3 },
          { name: 'AWS', gap: 3 },
          { name: 'System Design', gap: 3 },
          { name: 'CI/CD', gap: 2 },
          { name: 'Kubernetes', gap: 2 },
          { name: 'TypeScript', gap: 2 },
          { name: 'Testing', gap: 2 },
          { name: 'React', gap: 1 },
          { name: 'SQL', gap: 1 }
        ],
        learning_path: [
          'Docker', 'AWS', 'System Design', 'CI/CD',
          'Kubernetes', 'TypeScript', 'Testing', 'React', 'SQL'
        ],
        resources: {
          'Docker': [
            'Docker Deep Dive (Nigel Poulton)',
            'Play with Docker (labs.play-with-docker.com)',
            'Dockerfile Best Practices (Docker Docs)'
          ],
          'AWS': [
            'AWS Certified Cloud Practitioner (Coursera)',
            'AWS Well-Architected Framework',
            'A Cloud Guru — Solutions Architect Path'
          ],
          'System Design': [
            'Designing Data-Intensive Applications (Martin Kleppmann)',
            'System Design Primer (GitHub)',
            'Gaurav Sen System Design (YouTube)'
          ],
          'CI/CD': [
            'GitHub Actions Documentation',
            'Jenkins Pipeline Tutorial',
            'GitLab CI/CD Quickstart'
          ],
          'Kubernetes': [
            'Kubernetes the Hard Way (Kelsey Hightower)',
            'KodeKloud Kubernetes for Beginners',
            'Official Kubernetes Tutorials'
          ],
          'TypeScript': [
            'TypeScript Handbook (typescriptlang.org)',
            'Total TypeScript by Matt Pocock',
            'Effective TypeScript (Dan Vanderkam)'
          ],
          'Testing': [
            'Test-Driven Development by Example (Kent Beck)',
            'Jest Documentation',
            'pytest Documentation'
          ],
          'React': [
            'Advanced React Patterns (Kent C. Dodds)',
            'React.dev Official Docs',
            'Epic React by Kent C. Dodds'
          ],
          'SQL': [
            'SQLBolt Interactive Tutorial',
            'Mode SQL Tutorial',
            'LeetCode SQL Problem Set'
          ]
        },
        reasoning: {
          'Docker': 'Essential for containerized deployment and microservice architecture',
          'AWS': 'Required for cloud infrastructure management and scalability',
          'System Design': 'Critical for designing reliable distributed systems at scale',
          'CI/CD': 'Automates testing and deployment for rapid delivery',
          'Kubernetes': 'Needed for container orchestration in production environments',
          'TypeScript': 'Improves code reliability with static type checking',
          'Testing': 'Ensures code quality and prevents production regressions',
          'React': 'Role requires advanced component architecture and patterns',
          'SQL': 'Deeper querying skills needed for complex data operations'
        },
        metrics: {
          skills_extracted: 15,
          gap_count: 9,
          path_length: 9,
          efficiency_score: 0.625
        }
      }), 1200);
    });
  }

  const form = new FormData();
  form.append('resume', resumeFile);
  form.append('jd', jdFile);

  const res = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Server error: ${res.status}`);
  }

  return res.json();
}

/** Fetch AI reasoning trace for a specific skill */
export async function explainSkill(skillName) {
  const res = await fetch(`${API_BASE}/explain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ skill: skillName })
  });
  if (!res.ok) throw new Error('Explainability fetch failed');
  return res.json();
}

/** Lightweight Progress loop to fetch/submit quizzes */
export async function skillProgress(payload) {
  const res = await fetch(`${API_BASE}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Progress check failed');
  return res.json();
}
