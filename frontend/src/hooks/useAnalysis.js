import { useApp } from '../context/AppContext';
import { analyzeFiles } from '../api';

const PHASES = [
  { key: 'uploading', label: 'Uploading documents…', delay: 0 },
  { key: 'extracting', label: 'Extracting skills from resume…', delay: 600 },
  { key: 'analyzing', label: 'Analyzing skill gaps with AI…', delay: 1400 },
  { key: 'building', label: 'Building your learning roadmap…', delay: 2400 },
];

export function useAnalysis() {
  const {
    setAnalysisData,
    setLoading,
    setAnalysisPhase,
    setError,
    showToast,
    navigate,
  } = useApp();

  async function runAnalysis(resumeFile, jdFile) {
    if (!resumeFile || !jdFile) return;

    setLoading(true);
    setError(null);
    setAnalysisData(null);
    setAnalysisPhase('uploading');

    // Animate through phases (visual feedback regardless of actual API timing)
    const timers = PHASES.map(({ key, delay }) =>
      setTimeout(() => setAnalysisPhase(key), delay)
    );

    try {
      const data = await analyzeFiles(resumeFile, jdFile);

      // Clear phase timers
      timers.forEach(clearTimeout);

      setAnalysisPhase('done');
      setAnalysisData(data);
      showToast('Analysis complete! Your dashboard is ready.', 'success');

      // Brief pause to show "done" state before navigating
      await new Promise(r => setTimeout(r, 500));
      navigate('gaps');
    } catch (err) {
      timers.forEach(clearTimeout);
      setAnalysisPhase('error');
      const msg = err.message || 'Analysis failed. Please try again.';
      setError(msg);
      showToast(msg, 'error', 6000);
    } finally {
      setLoading(false);
      // Reset phase after a moment so overlay can hide cleanly
      setTimeout(() => setAnalysisPhase('idle'), 300);
    }
  }

  return { runAnalysis };
}
