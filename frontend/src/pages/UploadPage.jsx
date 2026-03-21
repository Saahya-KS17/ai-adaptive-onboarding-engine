import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useAnalysis } from '../hooks/useAnalysis';

const ACCEPTED = '.pdf,.txt,text/plain,application/pdf';

function FileDropZone({ label, file, onPick, id, icon }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  return (
    <button
      type="button" id={id}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); onPick(e.dataTransfer.files[0]); }}
      className={`file-drop-zone${dragOver ? ' drag-over' : ''}${file ? ' has-file' : ''}`}
    >
      <input
        ref={inputRef} id={id + '-input'} type="file" style={{ display: 'none' }}
        accept={ACCEPTED} onChange={(e) => onPick(e.target.files[0])}
      />
      <div className={`drop-icon${file ? ' drop-icon-success' : ''}`}>
        <span>{file ? '✓' : icon}</span>
      </div>
      <div>
        <p className={`drop-label${file ? ' drop-label-success' : ''}`}>{label}</p>
        {file
          ? <p className="drop-filename">{file.name}</p>
          : <p className="drop-hint">Drag & drop or click · PDF or TXT</p>
        }
      </div>
    </button>
  );
}

export default function UploadPage() {
  const [resume, setResume] = useState(null);
  const [jd, setJd]         = useState(null);
  const { loading, error, navigate } = useApp();
  const { runAnalysis }     = useAnalysis();

  const isMock = window.location.search.includes('mock=true');

  async function handleSubmit(e) {
    e.preventDefault();
    await runAnalysis(resume, jd);
  }

  const canSubmit = resume && jd && !loading;

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="badge badge-blue">Step 1 · Upload Files</div>
        <h1 className="page-title">Initialize Diagnostics</h1>
        <p className="page-subtitle">
          Upload your resume and job description to begin AI-powered skill gap analysis.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="glass-card upload-card">
          {isMock && (
            <div className="alert alert-warning">
              <span>⚡</span>
              <span>Demo mode — mock data will be used (instant results)</span>
            </div>
          )}

          <div className="upload-grid">
            <FileDropZone
              label="Candidate Resume" file={resume} onPick={setResume}
              id="upload-resume" icon="📄"
            />
            <FileDropZone
              label="Job Description" file={jd} onPick={setJd}
              id="upload-jd" icon="📋"
            />
          </div>

          {/* File read status */}
          <div className="upload-status-row">
            <div className={`upload-status-dot ${resume ? 'status-ready' : 'status-empty'}`} />
            <span className="upload-status-text">
              {resume ? `Resume: ${resume.name}` : 'No resume selected'}
            </span>
            <div className={`upload-status-dot ${jd ? 'status-ready' : 'status-empty'}`} style={{ marginLeft: 16 }} />
            <span className="upload-status-text">
              {jd ? `JD: ${jd.name}` : 'No job description selected'}
            </span>
          </div>

          <button
            id="submit-analysis" type="submit"
            disabled={!canSubmit}
            className={canSubmit ? 'btn-primary btn-full' : 'btn-disabled btn-full'}
          >
            {loading ? 'Analyzing…' : 'Run Analysis →'}
          </button>

          {/* Retry link if error */}
          {error && !loading && (
            <div className="upload-error-row">
              <p className="upload-error-msg">⚠ {error}</p>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => handleSubmit({ preventDefault: () => {} })}
                disabled={!canSubmit}
              >
                ↺ Retry
              </button>
            </div>
          )}
        </div>
      </form>

      {/* Already have analysis? */}
      <div className="upload-shortcut">
        <p className="upload-shortcut-text">Already ran an analysis?</p>
        <button className="btn-ghost" onClick={() => navigate('gaps')}>
          Go to Dashboard →
        </button>
      </div>
    </div>
  );
}
