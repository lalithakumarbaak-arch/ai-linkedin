import React from 'react';
import { Moon, RotateCcw, Sparkles, Sun, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INDUSTRY_LIST } from '../data/industryKeywords';
import { IndustryId } from '../types/profile';

export const Settings: React.FC = () => {
  const { settings, setSettings, toggleTheme, loadSampleProfile, resetProfile, clearHistory } =
    useApp();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Application Settings</h1>
          <p className="page-description">
            Configure theme preferences, default target industry, and LocalStorage data management.
          </p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 className="card-title">Appearance &amp; Analysis Preferences</h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Theme Mode</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Current mode: {settings.theme === 'light' ? 'Light' : 'Dark'}
              </div>
            </div>
            <button type="button" className="btn btn-secondary" onClick={toggleTheme}>
              {settings.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span>Switch to {settings.theme === 'light' ? 'Dark' : 'Light'} Mode</span>
            </button>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="default-ind">
              Default Target Industry for New Profiles
            </label>
            <select
              id="default-ind"
              className="form-select"
              value={settings.defaultIndustry}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  defaultIndustry: e.target.value as IndustryId,
                }))
              }
            >
              {INDUSTRY_LIST.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={settings.autoSaveHistory}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, autoSaveHistory: e.target.checked }))
              }
            />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              Automatically save analyses to LocalStorage history
            </span>
          </label>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 className="card-title">Workspace &amp; Storage Management</h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            All profile details and analysis reports are stored locally in your browser without any
            external database.
          </p>

          <button type="button" className="btn btn-secondary" onClick={loadSampleProfile}>
            <Sparkles size={16} />
            <span>Restore Sample Profile (John Doe)</span>
          </button>

          <button type="button" className="btn btn-secondary" onClick={resetProfile}>
            <RotateCcw size={16} />
            <span>Reset Active Profile Form</span>
          </button>

          <button type="button" className="btn btn-danger" onClick={clearHistory}>
            <Trash2 size={16} />
            <span>Clear Saved Analysis History</span>
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 8 }}>About This Project</h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          <strong>AI LinkedIn Profile Optimizer</strong> (Task ID: <code>AI-RP-009</code>) was built
          for the <strong>Data Alcott Systems AI &amp; Data Science Internship</strong> (Student Code:{' '}
          <code>DAS015039</code>, Domain: Resume &amp; Placement Solutions NLP).
        </p>
      </div>
    </div>
  );
};
