import { useState } from 'react';
import { analyzeFiles } from './api';
import UploadPanel from './components/UploadPanel';
import SkillsComparison from './components/SkillsComparison';
import GapAnalysis from './components/GapAnalysis';
import LearningPath from './components/LearningPath';
import ReasoningTrace from './components/ReasoningTrace';
import ResourceList from './components/ResourceList';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(resume, jd) {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await analyzeFiles(resume, jd);
      setData(result);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent relative z-10">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 glass-panel border-b-0 border-t-0 border-l-0 border-r-0 border-b-[var(--color-border)] shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#10b981] shadow-[0_0_20px_rgba(139,92,246,0.4)] animate-float">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              AI Adaptive Onboarding Engine
            </h1>
            <p className="text-xs font-medium text-[var(--color-text-muted)] mt-0.5 tracking-wide uppercase">
              Skill-Gap Analysis & Roadmap
            </p>
          </div>
        </div>
      </header>

      {/* ── Main Content ────────────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8 relative z-20">
        {/* Upload */}
        <UploadPanel onSubmit={handleSubmit} loading={loading} />

        {/* Error */}
        {error && (
          <div className="animate-fade-up glass-card !border-[var(--color-danger)]/50 !bg-[var(--color-danger)]/10 p-5 flex items-start gap-4 rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.1)]">
            <div className="p-2 rounded-full bg-[var(--color-danger)]/20 mt-0.5 shrink-0">
              <svg className="w-5 h-5 text-[var(--color-danger)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--color-danger)]">Analysis Failed</h3>
              <p className="text-sm text-[var(--color-danger)]/80 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="space-y-8">
            <SkillsComparison resumeSkills={data.resume_skills} jdSkills={data.jd_skills} />
            <GapAnalysis gaps={data.skill_gaps} />
            <LearningPath path={data.learning_path} />
            <ReasoningTrace reasoning={data.reasoning} />
            <ResourceList resources={data.resources} />
          </div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-[var(--color-border-subtle)] mt-16 relative z-10 glass-panel">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 text-center text-sm text-[var(--color-text-muted)] font-medium">
          Powered by <span className="text-[var(--color-accent)]">Antigravity AI</span> — Precision Skill Mapping
        </div>
      </footer>
    </div>
  );
}
