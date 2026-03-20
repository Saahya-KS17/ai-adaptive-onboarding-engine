import { useState, useRef } from 'react';

const ACCEPTED = '.pdf,.txt,text/plain,application/pdf';

function FileSlot({ label, file, onPick, id }) {
  const ref = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  return (
    <button
      type="button" id={id}
      onClick={() => ref.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); onPick(e.dataTransfer.files[0]); }}
      className={`
        group relative surface-card flex flex-col items-center justify-center p-8 cursor-pointer
        transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(212,255,0,0.1)]
        hover:border-[var(--color-accent)]/50 min-h-[220px] rounded-2xl border border-dashed
        ${dragOver
          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/5'
          : file
            ? 'border-[var(--color-success)]/30 bg-[var(--color-success)]/5'
            : 'border-[var(--color-border)] bg-transparent'
        }
      `}
    >
      {/* Hover glow background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/0 to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[23px] pointer-events-none"></div>

      <input
        ref={ref}
        id={id + "-input"}
        type="file"
        className="hidden"
        accept={ACCEPTED}
        onChange={(e) => onPick(e.target.files[0])}
      />

      <div className="w-16 h-16 mb-6 rounded-full bg-[var(--color-surface-overlay)] border border-[var(--color-border)] flex items-center justify-center group-hover:bg-[var(--color-accent)]/10 group-hover:border-[var(--color-accent)]/30 transition-colors shadow-inner">
        {file ? (
          <svg className="w-8 h-8 text-[var(--color-success)] group-hover:text-[var(--color-accent)] transition-colors drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] transition-colors drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
        )}
      </div>
      <div className="text-center relative z-10">
        <p className="text-sm font-medium text-[var(--color-text-primary)]">{label}</p>
        {file
          ? <p className="text-xs text-[var(--color-success)] mt-1 truncate max-w-[180px]">{file.name}</p>
          : <p className="text-xs text-[var(--color-text-muted)] mt-1">PDF or TXT</p>
        }
      </div>
    </button>
  );
}

export default function UploadPanel({ onSubmit, loading }) {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (resume && jd) onSubmit(resume, jd); }}
      className="animate-fade-up max-w-2xl mx-auto">
      <div className="surface-section relative p-8 md:p-12 overflow-hidden shadow-2xl backdrop-blur-xl">
        {/* Subtle inner grid for the upload hub */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJwdXJlIi8+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGthPSIxIi8+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-20 pointer-events-none"></div>

        <div className="relative z-10 text-center mb-10">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] tracking-wide">Initialize Diagnostics</h2>
          <p className="text-sm text-[var(--color-text-secondary)] mt-2">
            Provide a resume and job description to begin high-fidelity path generation
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <FileSlot label="Candidate Resume" file={resume} onPick={setResume} id="upload-resume" />
          <FileSlot label="Job Description" file={jd} onPick={setJd} id="upload-jd" />
        </div>

        <div className="relative z-10 flex justify-center text-center mt-4">
          <button
            id="submit-analysis" type="submit"
            disabled={!resume || !jd || loading}
            className={`
              group relative inline-flex items-center justify-center gap-3 px-12 py-4 bg-[var(--color-accent)] text-black font-extrabold text-[15px] uppercase tracking-widest rounded-full transition-all
              disabled:opacity-50 disabled:cursor-not-allowed
              ${resume && jd && !loading
                ? 'hover:bg-[var(--color-accent-hover)] hover:shadow-[0_0_40px_rgba(212,255,0,0.4)] hover:-translate-y-1 animate-pulse-once'
                : 'bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border border-[var(--color-border)] cursor-not-allowed'
              }
            `}
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                  <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                </svg>
                Analyzing…
              </span>
            ) : 'Run Analysis'}
          </button>
        </div>
      </div>
    </form>
  );
}
