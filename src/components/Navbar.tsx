import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Moon, Sparkles, Sun, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { settings, toggleTheme, profile, currentReport, loadSampleProfile } = useApp();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={18} />
        </button>

        <Link to="/" className="brand-link">
          <div className="brand-logo">
            <Sparkles size={19} />
          </div>
          <div>
            <div className="brand-title">AI LinkedIn Profile Optimizer</div>
            <div className="brand-subtitle">Data Alcott Systems • AI-RP-009</div>
          </div>
        </Link>
      </div>

      <div className="navbar-actions">
        <span
          className="skill-tag skill-tag--industry"
          title="Current active profile score"
          style={{ display: 'inline-flex' }}
        >
          <UserCheck size={14} />
          <span>
            {profile.fullName || 'Guest Profile'}: {currentReport.overallScore.finalScore}/100
          </span>
        </span>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={loadSampleProfile}
          title="Load John Doe sample profile"
        >
          Load Sample
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle light and dark theme"
          title={settings.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {settings.theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
};
