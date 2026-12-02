import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { AppProvider } from './context/AppContext';
import { CompetitorAnalysis } from './pages/CompetitorAnalysis';
import { Dashboard } from './pages/Dashboard';
import { HeadlineGenerator } from './pages/HeadlineGenerator';
import { History } from './pages/History';
import { Home } from './pages/Home';
import { KeywordAnalysis } from './pages/KeywordAnalysis';
import { MissingSkills } from './pages/MissingSkills';
import { ProfileAnalysis } from './pages/ProfileAnalysis';
import { ProfileInput } from './pages/ProfileInput';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { SummaryOptimizer } from './pages/SummaryOptimizer';

export const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
          <div className="app-body">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile-input" element={<ProfileInput />} />
                <Route path="/profile-analysis" element={<ProfileAnalysis />} />
                <Route path="/keyword-analysis" element={<KeywordAnalysis />} />
                <Route path="/missing-skills" element={<MissingSkills />} />
                <Route path="/headline-generator" element={<HeadlineGenerator />} />
                <Route path="/summary-optimizer" element={<SummaryOptimizer />} />
                <Route path="/competitor-analysis" element={<CompetitorAnalysis />} />
                <Route path="/history" element={<History />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
