import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EMPTY_PROFILE, SAMPLE_PROFILE } from '../data/skillDatabase';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { runFullProfileAnalysis } from '../services/reportService';
import { ProfileAnalysisReport } from '../types/analysis';
import { AppSettings, LinkedInProfile } from '../types/profile';

interface AppContextValue {
  profile: LinkedInProfile;
  setProfile: (value: LinkedInProfile | ((prev: LinkedInProfile) => LinkedInProfile)) => void;
  currentReport: ProfileAnalysisReport;
  history: ProfileAnalysisReport[];
  settings: AppSettings;
  setSettings: (value: AppSettings | ((prev: AppSettings) => AppSettings)) => void;
  analyzeAndSave: (targetProfile?: LinkedInProfile) => ProfileAnalysisReport;
  loadSampleProfile: () => ProfileAnalysisReport;
  resetProfile: () => void;
  selectReportFromHistory: (reportId: string) => void;
  deleteHistoryReport: (reportId: string) => void;
  clearHistory: () => void;
  selectedReportId: string | null;
  activeReport: ProfileAnalysisReport;
  toggleTheme: () => void;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  defaultIndustry: 'ai_ml',
  autoSaveHistory: true,
  showDetailedNlpMetrics: true,
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useLocalStorage<LinkedInProfile>(
    'ailpo_current_profile_v1',
    SAMPLE_PROFILE
  );
  const [history, setHistory] = useLocalStorage<ProfileAnalysisReport[]>(
    'ailpo_analysis_history_v1',
    []
  );
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    'ailpo_settings_v1',
    DEFAULT_SETTINGS
  );
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  const currentReport = useMemo(() => runFullProfileAnalysis(profile), [profile]);

  // Seed initial history on first load if empty and sample profile is active
  useEffect(() => {
    if (history.length === 0 && profile.fullName.trim()) {
      const initial = runFullProfileAnalysis(profile);
      setHistory([initial]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const analyzeAndSave = (targetProfile?: LinkedInProfile): ProfileAnalysisReport => {
    const source = targetProfile || profile;
    if (targetProfile) {
      setProfile(targetProfile);
    }
    const report = runFullProfileAnalysis(source);
    if (settings.autoSaveHistory) {
      setHistory((prev) => [report, ...prev].slice(0, 30));
    }
    setSelectedReportId(report.id);
    return report;
  };

  const loadSampleProfile = (): ProfileAnalysisReport => {
    setProfile(SAMPLE_PROFILE);
    const report = runFullProfileAnalysis(SAMPLE_PROFILE);
    if (settings.autoSaveHistory) {
      setHistory((prev) => [report, ...prev].slice(0, 30));
    }
    setSelectedReportId(report.id);
    return report;
  };

  const resetProfile = () => {
    setProfile({ ...EMPTY_PROFILE, targetIndustry: settings.defaultIndustry });
    setSelectedReportId(null);
  };

  const selectReportFromHistory = (reportId: string) => {
    setSelectedReportId(reportId);
  };

  const deleteHistoryReport = (reportId: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== reportId));
    if (selectedReportId === reportId) {
      setSelectedReportId(null);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    setSelectedReportId(null);
  };

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const activeReport = useMemo(() => {
    if (selectedReportId) {
      const found = history.find((item) => item.id === selectedReportId);
      if (found) return found;
    }
    return currentReport;
  }, [selectedReportId, history, currentReport]);

  const value: AppContextValue = {
    profile,
    setProfile,
    currentReport,
    history,
    settings,
    setSettings,
    analyzeAndSave,
    loadSampleProfile,
    resetProfile,
    selectReportFromHistory,
    deleteHistoryReport,
    clearHistory,
    selectedReportId,
    activeReport,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
