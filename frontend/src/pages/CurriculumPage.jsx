import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext';
import { explainSkill, skillProgress } from '../api';
import EmptyState from '../components/ui/EmptyState';

/** Intelligently format resources that are raw URLs vs plain text queries */
function parseResource(r, skill) {
  if (typeof r === 'string' && r.startsWith('http')) {
    try {
      const url = new URL(r);
      const host = url.hostname.replace('www.', '');
      return { href: r, label: host }; // Shorter label for chips
    } catch {
      return { href: r, label: 'External Link' };
    }
  }
  return {
    href: `https://www.google.com/search?q=${encodeURIComponent(r)}`,
    label: r.length > 25 ? r.substring(0, 25) + '...' : r
  };
}

export default function CurriculumPage() {
  const { analysisData } = useApp();
  const [explainData, setExplainData] = useState({});
  const [loadingExplain, setLoadingExplain] = useState({});
  const [coveredSkills, setCoveredSkills] = useState({});

  const [quizState, setQuizState] = useState(null);

  const toggleExplain = async (skill) => {
    if (explainData[skill]) {
      setExplainData(prev => ({ ...prev, [skill]: null }));
      return;
    }
    setLoadingExplain(prev => ({ ...prev, [skill]: true }));
    try {
      const data = await explainSkill(skill);
      setExplainData(prev => ({ ...prev, [skill]: data }));
    } catch(e) { console.error('Explain failed', e); }
    setLoadingExplain(prev => ({ ...prev, [skill]: false }));
  };

  const startProgress = async (skill) => {
    setQuizState({ skill, loading: true });
    try {
      const res = await skillProgress({ skill, action: "get_quiz" });
      setQuizState({ skill, quiz: res.quiz, answers: [], result: null, loading: false });
    } catch(e) { console.error(e); setQuizState(null); }
  };

  const handleQuizSubmit = async () => {
    setQuizState(prev => ({ ...prev, loading: true }));
    try {
      let score = 0;
      quizState.quiz.forEach((q, i) => {
        if (quizState.answers[i] === q.answer) score += 0.5;
      });
      const res = await skillProgress({ skill: quizState.skill, action: "submit_quiz", prev_score: 0.5, quiz_score: score });
      setQuizState(prev => ({ ...prev, result: res, loading: false }));
      if (res.passed) {
        setCoveredSkills(prev => ({ ...prev, [quizState.skill]: true }));
        setTimeout(() => setQuizState(null), 1500); // UI automatically dismisses allowing user to see checkmark!
      }
    } catch(e) { console.error(e); setQuizState(null); }
  };

  if (!analysisData) {
    return <EmptyState icon="📚" title="No curriculum yet" description="Run an analysis to get your personalized curated curriculum." />;
  }

  const { learning_path = [], resources = {} } = analysisData;
  const withResources = learning_path.filter(s => resources[s]?.length > 0);
  const totalResources = Object.values(resources).flat().length;

  // Segment skills into 3 Bootcamp Modules
  const third = Math.ceil(withResources.length / 3) || 1;
  const modules = [
    { id: 1, title: "Phase 1: Foundation Building", desc: "Core principles and prerequisite knowledge.", skills: withResources.slice(0, third) },
    { id: 2, title: "Phase 2: Core Execution", desc: "Applied methodologies and primary toolsets.", skills: withResources.slice(third, third * 2) },
    { id: 3, title: "Phase 3: Mastery & Application", desc: "Advanced concepts and complex integration.", skills: withResources.slice(third * 2) }
  ].filter(m => m.skills.length > 0);

  return (
    <div className="page-container">
      <div className="page-header" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 24 }}>
        <h1 className="page-title">Curated Training Syllabus</h1>
        <p className="page-subtitle">Your onboarding journey mapped into structured, actionable phases.</p>
        
        <div className="curriculum-stats" style={{ marginTop: 24 }}>
          <span className="curriculum-stat" style={{ color: '#a78bfa', background: '#a78bfa10', borderColor: '#a78bfa25' }}>
            {modules.length} Training Phases
          </span>
          <span className="curriculum-stat" style={{ color: '#60a5fa', background: '#60a5fa10', borderColor: '#60a5fa25' }}>
            {withResources.length} Key Topics
          </span>
          <span className="curriculum-stat" style={{ color: '#34d399', background: '#34d39910', borderColor: '#34d39925' }}>
            {totalResources} Handpicked Materials
          </span>
        </div>
      </div>

      <div className="syllabus-layout">
        {modules.map((mod, idx) => (
          <div key={mod.id} className="syllabus-module glass-card" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="syllabus-module-header">
              <div className="syllabus-module-badge">0{mod.id}</div>
              <div>
                <h2 className="syllabus-module-title">{mod.title}</h2>
                <p className="syllabus-module-desc">{mod.desc}</p>
              </div>
            </div>
            
            <div className="syllabus-tracks">
              {mod.skills.map((skill, sIdx) => (
                <div key={skill} className="syllabus-track">
                  <div className="syllabus-track-info">
                    <span className="syllabus-track-bullet"></span>
                    <h3 className="syllabus-track-skill">{skill} {coveredSkills[skill] && '✅'}</h3>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                      <button className="btn-outline btn-sm" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => toggleExplain(skill)}>
                        {loadingExplain[skill] ? '...' : (explainData[skill] ? 'Hide Reasoning' : '💡 Show AI Reasoning')}
                      </button>
                      <button className="btn-primary btn-sm" style={{ padding: '4px 8px', fontSize: '11px' }} onClick={() => startProgress(skill)}>
                        Check Progress
                      </button>
                    </div>
                  </div>

                  {explainData[skill] && (
                    <div className="explain-panel" style={{ background: 'rgba(167,139,250,0.05)', padding: '12px 16px', borderRadius: '8px', borderLeft: '2px solid #a78bfa', fontSize: '12px', color: '#e5e7eb', marginTop: '6px' }}>
                      <div style={{ marginBottom: 4 }}><strong style={{ color: '#c4b5fd' }}>Why Missing:</strong> {explainData[skill].reason_missing}</div>
                      <div style={{ marginBottom: 4 }}><strong style={{ color: '#c4b5fd' }}>Why Added:</strong> {explainData[skill].why_added}</div>
                      <div style={{ marginBottom: 4 }}><strong style={{ color: '#c4b5fd' }}>Placement:</strong> {explainData[skill].order_reason}</div>
                      <div><strong style={{ color: '#c4b5fd' }}>AI Confidence:</strong> {explainData[skill].confidence * 100}%</div>
                    </div>
                  )}
                  <div className="syllabus-track-resources">
                    {resources[skill].map((r, i) => {
                      const parsed = parseResource(r, skill);
                      return (
                        <a key={i} href={parsed.href} target="_blank" rel="noopener noreferrer" className="syllabus-chip">
                          <span className="syllabus-chip-icon">↗</span> {parsed.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {quizState && createPortal(
        <div className="quiz-modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-card" style={{ width: '400px', maxWidth: '90%', padding: '24px' }}>
            <h2 style={{ fontSize: '16px', color: 'white', marginBottom: '16px' }}>Assess: {quizState.skill}</h2>
            {quizState.loading ? (
              <p style={{ color: '#9ca3af' }}>Loading...</p>
            ) : quizState.result ? (
              <div>
                <p style={{ marginBottom: '16px', color: quizState.result.passed ? '#34d399' : '#f87171' }}>
                  {quizState.result.message} (Score: {(quizState.result.new_score * 100).toFixed(0)}%)
                </p>
                <button className="btn-primary btn-full" onClick={() => setQuizState(null)}>Close</button>
              </div>
            ) : (
              <div>
                {quizState.quiz?.map((q, i) => (
                  <div key={i} style={{ marginBottom: '16px' }}>
                    <p style={{ fontSize: '13px', color: '#e5e7eb', marginBottom: '8px' }}>{q.question}</p>
                    {q.options.map((opt, oIdx) => (
                      <label key={oIdx} style={{ display: 'block', fontSize: '12px', color: '#9ca3af', marginBottom: '6px', cursor: 'pointer' }}>
                        <input type="radio" name={`q_${i}`} checked={quizState.answers[i] === oIdx} onChange={() => {
                          const newAns = [...quizState.answers];
                          newAns[i] = oIdx;
                          setQuizState(prev => ({...prev, answers: newAns}));
                        }} style={{ marginRight: '8px' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '8px', marginTop: '24px' }}>
                  <button className="btn-outline btn-full" onClick={() => setQuizState(null)}>Cancel</button>
                  <button className="btn-primary btn-full" onClick={handleQuizSubmit} disabled={quizState.answers.length !== quizState.quiz?.length || quizState.answers.includes(undefined)}>Submit</button>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
