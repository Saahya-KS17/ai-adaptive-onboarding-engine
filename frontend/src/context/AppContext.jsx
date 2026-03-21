import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading]           = useState(false);
  const [analysisPhase, setAnalysisPhase] = useState('idle'); // idle | uploading | extracting | analyzing | building | done | error
  const [error, setError]               = useState(null);
  const [toast, setToast]               = useState(null);    // { message, type: 'success'|'error'|'info' }
  const [currentPage, setCurrentPage]   = useState('home');

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), duration);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const analysisReady = !!analysisData;

  return (
    <AppContext.Provider value={{
      // Data
      analysisData, setAnalysisData,
      analysisReady,
      // Loading
      loading, setLoading,
      analysisPhase, setAnalysisPhase,
      // Error
      error, setError,
      // Toast
      toast, showToast, dismissToast,
      // Routing
      currentPage, navigate,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
