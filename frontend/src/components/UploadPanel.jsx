import { useState, useRef } from 'react';

const ACCEPTED = '.pdf,.txt,text/plain,application/pdf';

function FileSlot({ label, file, onPick, id }) {
  const ref = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onPick(dropped);
  }

  return (
    <button
      type="button"
      id={id}
      onClick={() => ref.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`
        relative flex flex-col items-center justify-center gap-3
        rounded-2xl border-2 border-dashed p-8 transition-all duration-200
        cursor-pointer min-h-[180px] w-full
        ${dragOver
          ? 'border-[var(--color-accent)] bg-[var(--color-accent-muted)]'
          : file
            ? 'border-[var(--color-success)]/40 bg-[var(--color-success)]/5'
            : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-surface-overlay)]'
        }
      `}
    >
      <input
        ref={ref}
        type="file"
        accept={ACCEPTED}
        className="hidden"
        onChange={(e) => onPick(e.target.files[0])}
      />

      {/* Icon */}
      {file ? (
        <svg className="w-10 h-10 text-[var(--color-success)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ) : (
        <svg className="w-10 h-10 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
        </svg>
      )}

      <div className="text-center">
        <p className="text-sm font-medium text-[var(--color-text-primary)]">{label}</p>
        {file ? (
          <p className="text-xs text-[var(--color-success)] mt-1 truncate max-w-[200px]">{file.name}</p>
        ) : (
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Drag & drop or click to select</p>
        )}
      </div>
    </button>
  );
}

export default function UploadPanel({ onSubmit, loading }) {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (resume && jd) onSubmit(resume, jd);
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-up w-full">
      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden group">
        {/* Glow effect on hover purely decorative */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--color-accent)]/20 to-purple-500/20 border border-[var(--color-accent)]/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Upload Blueprint</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)] mt-0.5">Initialize the analysis engine</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <FileSlot label="Candidate Resume" file={resume} onPick={setResume} id="upload-resume" />
          <FileSlot label="Job Description" file={jd} onPick={setJd} id="upload-jd" />
        </div>

        <button
          id="submit-analysis"
          type="submit"
          disabled={!resume || !jd || loading}
          className={`
            relative w-full py-4 rounded-2xl font-bold text-[15px] tracking-wide transition-all duration-300 overflow-hidden
            ${resume && jd && !loading
              ? 'bg-gradient-to-r from-[var(--color-accent)] to-[#10b981] text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.4)] hover:-translate-y-0.5 transform focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-accent)] focus:ring-offset-[var(--color-surface)]'
              : 'bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] border border-[var(--color-border)] cursor-not-allowed opacity-70'
            }
          `}
        >
          {loading ? (
            <span className="inline-flex items-center gap-2.5">
              <svg className="w-5 h-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
              </svg>
              Neural Engines Processing…
            </span>
          ) : (
            'Run Gap Analysis'
          )}
        </button>
      </div>
    </form>
  );
}
