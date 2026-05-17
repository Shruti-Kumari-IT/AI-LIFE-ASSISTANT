import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import ApiKeyModal from './components/ApiKeyModal';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import PlannerPage from './pages/PlannerPage';
import StudyPage from './pages/StudyPage';
import WellnessPage from './pages/WellnessPage';
import ScamPage from './pages/ScamPage';
import CareerPage from './pages/CareerPage';
import EmergencyPage from './pages/EmergencyPage';

function AppContent() {
  const { activePage } = useApp();

  const pages = {
    dashboard: <Dashboard />,
    chat: <ChatPage />,
    planner: <PlannerPage />,
    study: <StudyPage />,
    wellness: <WellnessPage />,
    scam: <ScamPage />,
    career: <CareerPage />,
    emergency: <EmergencyPage />,
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden', background: 'var(--bg)' }}>
      <Sidebar />
      <main style={{
        flex: 1, overflowY: 'auto', height: '100vh',
        background: 'var(--bg)',
      }}>
        {/* Subtle grid background */}
        <div style={{
          position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(124,106,255,0.06) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(16,217,160,0.04) 0%, transparent 60%)',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          {pages[activePage] || <Dashboard />}
        </div>
      </main>
      <ApiKeyModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
