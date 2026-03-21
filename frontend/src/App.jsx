import { useApp, AppProvider } from './context/AppContext';
import AnimatedBackground from './components/layout/AnimatedBackground';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import AnalysisOverlay from './components/ui/AnalysisOverlay';
import Toast from './components/ui/Toast';

import LandingPage from './pages/LandingPage';
import UploadPage from './pages/UploadPage';
import SkillGapPage from './pages/SkillGapPage';
import CompetencyPage from './pages/CompetencyPage';
import AnalyticsPage from './pages/AnalyticsPage';
import RoadmapPage from './pages/RoadmapPage';
import CurriculumPage from './pages/CurriculumPage';

function AppShell() {
  const { currentPage, analysisReady } = useApp();

  function renderPage() {
    switch (currentPage) {
      case 'home': return <LandingPage />;
      case 'upload': return <UploadPage />;
      case 'gaps': return <SkillGapPage />;
      case 'competency': return <CompetencyPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'roadmap': return <RoadmapPage />;
      case 'curriculum': return <CurriculumPage />;
      default: return <LandingPage />;
    }
  }

  return (
    <div className="app-layout">
      <AnimatedBackground />
      <Sidebar activePage={currentPage} analysisReady={analysisReady} />
      <TopBar activePage={currentPage} />
      <AnalysisOverlay />
      <Toast />
      <main className="app-main">
        <div key={currentPage} className="page-enter">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
