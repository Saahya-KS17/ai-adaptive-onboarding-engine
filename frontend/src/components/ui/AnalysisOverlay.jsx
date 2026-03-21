import { useApp } from '../../context/AppContext';

const PHASE_STEPS = [
  { key: 'uploading', label: 'Uploading documents', icon: '📂' },
  { key: 'extracting', label: 'Extracting skills from resume', icon: '🔍' },
  { key: 'analyzing', label: 'Analyzing skill gaps with AI', icon: '🧠' },
  { key: 'building', label: 'Building learning roadmap', icon: '🗺️' },
  { key: 'done', label: 'Analysis complete!', icon: '✅' },
];

const PHASE_ORDER = ['uploading', 'extracting', 'analyzing', 'building', 'done'];

export default function AnalysisOverlay() {
  const { loading, analysisPhase } = useApp();
  if (!loading) return null;

  const currentIdx = PHASE_ORDER.indexOf(analysisPhase);

  return (
    <div className="overlay-backdrop">
      <div className="overlay-card">
        {/* Pulse icon */}
        <div className="overlay-pulse-ring">
          <div className="overlay-pulse-inner">
            <span className="overlay-main-icon">⚡</span>
          </div>
        </div>

        <h2 className="overlay-title">AI Analysis in Progress</h2>
        <p className="overlay-subtitle">Groq LLaMA 3.3 is processing your documents</p>

        {/* Steps */}
        <div className="overlay-steps">
          {PHASE_STEPS.map((step, i) => {
            const isDone = i < currentIdx;
            const isActive = i === currentIdx;
            const isPending = i > currentIdx;
            return (
              <div key={step.key} className={`overlay-step${isDone ? ' step-done' : isActive ? ' step-active' : ' step-pending'}`}>
                <div className="step-icon-wrap">
                  {isDone
                    ? <span className="step-check">✓</span>
                    : isActive
                      ? <span className="step-spinner" />
                      : <span className="step-num">{i + 1}</span>
                  }
                </div>
                <span className="step-label">{step.icon} {step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="overlay-progress-track">
          <div
            className="overlay-progress-fill"
            style={{ width: `${Math.max(5, (currentIdx / (PHASE_ORDER.length - 1)) * 100)}%` }}
          />
        </div>
        <p className="overlay-progress-pct">
          {Math.round(Math.max(5, (currentIdx / (PHASE_ORDER.length - 1)) * 100))}% complete
        </p>
      </div>
    </div>
  );
}
