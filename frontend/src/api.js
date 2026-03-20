const API_BASE = 'http://localhost:8000';

/**
 * Send resume and JD files to the analysis endpoint.
 *
 * @param {File} resumeFile  — candidate's resume (PDF)
 * @param {File} jdFile      — job description (PDF or TXT)
 * @returns {Promise<Object>} Structured analysis response
 */
export async function analyzeFiles(resumeFile, jdFile) {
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
