import React, { useState } from 'react';
import { Check, Copy, Info, Wand2 } from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';

export const SummaryOptimizer: React.FC = () => {
  const { setProfile, currentReport } = useApp();
  const { summaryOptimization } = currentReport;
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryOptimization.improvedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  const handleApply = () => {
    setProfile((prev) => ({
      ...prev,
      summary: summaryOptimization.improvedSummary,
    }));
    setApplied(true);
    setTimeout(() => setApplied(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Summary Optimizer</h1>
          <p className="page-description">
            Enhances clarity, tone, and keyword structure using strictly the facts present in your
            profile—never inventing degrees, jobs, or certifications.
          </p>
        </div>
      </div>

      {applied && (
        <div className="alert alert-success">
          <Check size={17} />
          <span>Improved summary applied to your profile!</span>
        </div>
      )}

      {/* Summary Diagnostics */}
      <div className="grid grid-3">
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Length Status</div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 6 }}>
            {summaryOptimization.lengthStatus}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Original: {summaryOptimization.originalSummary.length} chars • Improved:{' '}
            {summaryOptimization.improvedSummary.length} chars
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
            Missing Industry Keywords
          </div>
          <div className="tag-list">
            {summaryOptimization.missingIndustryKeywords.length === 0 ? (
              <span style={{ color: 'var(--success-text)', fontSize: '0.84rem' }}>
                All industry keywords covered!
              </span>
            ) : (
              summaryOptimization.missingIndustryKeywords.map((kw) => (
                <SkillTag key={kw} label={kw} variant="missing" />
              ))
            )}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8 }}>
            Missing Important Skills
          </div>
          <div className="tag-list">
            {summaryOptimization.missingImportantSkills.length === 0 ? (
              <span style={{ color: 'var(--success-text)', fontSize: '0.84rem' }}>
                Strong skill coverage!
              </span>
            ) : (
              summaryOptimization.missingImportantSkills.map((sk) => (
                <SkillTag key={sk} label={sk} variant="industry" />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Original vs Improved Side-by-Side */}
      <div className="grid grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card-header" style={{ marginBottom: 0 }}>
            <div>
              <h2 className="card-title">Original Summary</h2>
              <p className="card-subtitle">
                {summaryOptimization.originalSummary.length} characters
              </p>
            </div>
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              background: 'var(--bg-surface-alt)',
              border: '1px solid var(--border-color)',
              fontSize: '0.92rem',
              lineHeight: 1.65,
              minHeight: 150,
              color: 'var(--text-secondary)',
            }}
          >
            {summaryOptimization.originalSummary || 'No original summary entered yet.'}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card-header" style={{ marginBottom: 0 }}>
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Wand2 size={17} color="var(--brand-purple)" />
                Improved Summary
              </h2>
              <p className="card-subtitle">
                {summaryOptimization.improvedSummary.length} characters • Factual &amp; active voice
              </p>
            </div>
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              background: 'var(--info-bg)',
              border: '1px solid var(--info-border)',
              fontSize: '0.92rem',
              lineHeight: 1.65,
              minHeight: 150,
              color: 'var(--text-primary)',
            }}
          >
            {summaryOptimization.improvedSummary}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy Improved Summary'}</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleApply}>
              <span>Apply to Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Completeness & Wording Notes */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 12 }}>
          <Info size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Completeness &amp; Professional Wording Notes
        </h2>
        <div className="grid grid-2">
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>
              Content Completeness Checks
            </h3>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              {summaryOptimization.completenessNotes.map((note, i) => (
                <li key={i} style={{ marginBottom: 6 }}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>
              Wording Improvements
            </h3>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              {summaryOptimization.wordingSuggestions.map((note, i) => (
                <li key={i} style={{ marginBottom: 6 }}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
