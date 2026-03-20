import { useState } from 'react';
import { analyzeFiles } from './api';
import UploadPanel from './components/UploadPanel';
import Tabs from './components/Tabs';
import DashboardSummary from './components/DashboardSummary';
import SkillChart from './components/SkillChart';
import GapAnalysis from './components/GapAnalysis';
import LearningPath from './components/LearningPath';
import ReasoningTrace from './components/ReasoningTrace';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const hasResults = Boolean(
    data && (
      data.resume_skills?.length || data.jd_skills?.length ||
      data.skill_gaps?.length || data.learning_path?.length ||
      (data.reasoning && Object.keys(data.reasoning).length) ||
      (data.resources && Object.keys(data.resources).length)
    )
  );

  async function handleSubmit(resume, jd) {
    setLoading(true); setError(null); setData(null); setActiveTab('overview');
    try { 
      const response = await analyzeFiles(resume, jd);
      console.log('API Response:', response);
      setData(response); 
    }
    catch (err) { setError(err.message || 'Analysis failed.'); }
    finally { setLoading(false); }
  }

  function renderTabContent() {
    switch (activeTab) {
      case 'overview': return (
        <div className="space-y-20">
          <DashboardSummary
            resumeSkills={data.resume_skills}
            jdSkills={data.jd_skills}
            skillGaps={data.skill_gaps}
            metrics={data.metrics}
          />
          <GapAnalysis
            gaps={data.skill_gaps}
            reasoning={data.reasoning}
          />
        </div>
      );
      case 'skills': return (
        <div className="space-y-20">
          <SkillChart
            resumeSkills={data.resume_skills}
            jdSkills={data.jd_skills}
            skillGaps={data.skill_gaps}
          />
          <ReasoningTrace reasoning={data.reasoning} />
        </div>
      );
      case 'path': return (
        <LearningPath
          path={data.learning_path}
          resources={data.resources}
          resumeSkills={data.resume_skills}
          skillGaps={data.skill_gaps}
        />
      );
      default: return null;
    }
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center relative overflow-hidden" style={{ zIndex: 1 }}>

      {/* ── Header ──────────────────────────────────── */}
      <header className="w-full max-w-5xl pt-24 pb-12 text-center px-4 md:px-6">
        <div className="w-full flex flex-col items-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-[var(--color-accent)]/20 blur-xl rounded-full animate-pulse"></div>
            <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-accent)]/30 animate-float shadow-[0_0_20px_rgba(212,255,0,0.15)]">
              <svg className="w-7 h-7 text-[var(--color-accent)] drop-shadow-[0_0_8px_rgba(212,255,0,0.8)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[var(--color-text-primary)] to-[var(--color-accent-secondary)] drop-shadow-sm pb-2">
            AI Adaptive Onboarding Engine
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-2 tracking-wide">
            Skill-gap analysis & dependency-aware roadmap generation
          </p>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────── */}
      <main className="w-full max-w-5xl flex flex-col items-center px-4 md:px-6 pb-24 space-y-20 flex-1 relative" style={{ zIndex: 2 }}>
        
        {/* Upload Container */}
        <div className="w-full flex justify-center">
          <UploadPanel onSubmit={handleSubmit} loading={loading} />
        </div>

        {/* Error */}
        {error && (
          <div className="animate-fade-up surface-card p-5 flex items-start gap-4 !border-[var(--color-danger)]/30">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-danger)]/10 flex items-center justify-center shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-[var(--color-danger)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--color-danger)]">Analysis failed</p>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {data && hasResults && (
          <div className="w-full space-y-16">
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
            <div key={activeTab} className="animate-fade-up w-full">
              {renderTabContent()}
            </div>
          </div>
        )}

        {data && !hasResults && (
          <div className="animate-fade-up surface-card p-6 text-center !border-[var(--color-warning)]/30">
            <p className="text-sm font-medium text-[var(--color-warning)]">No skills extracted</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              The API may have returned empty results. Check backend logs or retry.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="border-t border-[var(--color-border)] py-8 text-center" style={{ position: 'relative', zIndex: 1 }}>
        <p className="text-xs text-[var(--color-text-muted)]">
          Built with dependency-graph intelligence · Skill normalization via sentence-transformers
        </p>
      </footer>
    </div>
  );
}
