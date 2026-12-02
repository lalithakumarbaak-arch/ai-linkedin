import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INDUSTRY_LIST } from '../data/industryKeywords';
import { ExperienceLevel, IndustryId } from '../types/profile';

export const HeadlineGenerator: React.FC = () => {
  const { profile, setProfile, currentReport } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [appliedMsg, setAppliedMsg] = useState('');

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(id);
    }
  };

  const handleApplyHeadline = (text: string) => {
    setProfile((prev) => ({ ...prev, headline: text }));
    setAppliedMsg('Applied selected headline to your active profile!');
    setTimeout(() => setAppliedMsg(''), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">AI Headline Generator</h1>
          <p className="page-description">
            Generates realistic LinkedIn headlines strictly from your target role, verified skills,
            industry, and experience level—without inventing credentials.
          </p>
        </div>
      </div>

      {appliedMsg && (
        <div className="alert alert-success">
          <Check size={17} />
          <span>{appliedMsg}</span>
        </div>
      )}

      {/* Parameters Card */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Headline Input Parameters</h2>
            <p className="card-subtitle">Adjust inputs to preview tailored suggestions immediately</p>
          </div>
        </div>

        <div className="grid grid-3">
          <div className="form-group">
            <label className="form-label" htmlFor="hl-role">
              Target Professional Role
            </label>
            <input
              id="hl-role"
              className="form-input"
              value={profile.targetRole}
              onChange={(e) => setProfile((prev) => ({ ...prev, targetRole: e.target.value }))}
              placeholder="e.g., Data Science Intern"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="hl-industry">
              Target Industry
            </label>
            <select
              id="hl-industry"
              className="form-select"
              value={profile.targetIndustry}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  targetIndustry: e.target.value as IndustryId,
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

          <div className="form-group">
            <label className="form-label" htmlFor="hl-level">
              Experience Level
            </label>
            <select
              id="hl-level"
              className="form-select"
              value={profile.experienceLevel}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  experienceLevel: e.target.value as ExperienceLevel,
                }))
              }
            >
              <option value="student">Student / Intern</option>
              <option value="entry">Entry-Level</option>
              <option value="mid">Mid-Level</option>
              <option value="senior">Senior</option>
            </select>
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            padding: 12,
            borderRadius: 10,
            background: 'var(--bg-surface-alt)',
            border: '1px solid var(--border-color)',
            fontSize: '0.86rem',
          }}
        >
          <strong>Current Active Headline: </strong>
          <span style={{ color: 'var(--text-secondary)' }}>
            {profile.headline || 'No headline set yet'}
          </span>
        </div>
      </div>

      {/* Suggestions */}
      <div className="grid grid-2">
        {currentReport.headlineSuggestions.map((hl) => (
          <div key={hl.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span className="skill-tag skill-tag--industry">
                  <Sparkles size={12} /> {hl.style}
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {hl.charCount} / 220 chars
                </span>
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.45 }}>
                {hl.text}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleCopy(hl.id, hl.text)}
              >
                {copiedId === hl.id ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedId === hl.id ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => handleApplyHeadline(hl.text)}
              >
                <span>Use This Headline</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
