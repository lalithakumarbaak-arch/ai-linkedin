import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  AlertCircle,
  BarChart3,
  FileText,
  GitCompare,
  History,
  Home,
  LayoutDashboard,
  Search,
  Settings,
  Sparkles,
  UserPen,
  Wand2,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Home', icon: Home },
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/profile-input', label: 'Profile Input', icon: UserPen },
    ],
  },
  {
    label: 'NLP & Scoring',
    items: [
      { to: '/profile-analysis', label: 'Profile Analysis', icon: BarChart3 },
      { to: '/keyword-analysis', label: 'Keyword Analysis', icon: Search },
      { to: '/missing-skills', label: 'Missing Skills', icon: AlertCircle },
    ],
  },
  {
    label: 'AI Optimization Tools',
    items: [
      { to: '/headline-generator', label: 'Headline Generator', icon: Sparkles },
      { to: '/summary-optimizer', label: 'Summary Optimizer', icon: Wand2 },
      { to: '/competitor-analysis', label: 'Competitor Comparison', icon: GitCompare },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { to: '/history', label: 'Analysis History', icon: History },
      { to: '/reports', label: 'Reports & Export', icon: FileText },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav" aria-label="Dashboard Navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="sidebar-section-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer-card">
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            Internship Project
          </div>
          <div>Data Alcott Systems</div>
          <div>Student Code: DAS015039</div>
          <div>Task ID: AI-RP-009</div>
        </div>
      </aside>
    </>
  );
};
