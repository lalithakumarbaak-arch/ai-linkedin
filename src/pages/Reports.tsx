import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, FileJson, FileText, History as HistoryIcon } from 'lucide-react';
import { RecommendationCard } from '../components/RecommendationCard';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';
import { INDUSTRY_DATABASE } from '../data/industryKeywords';
import { exportReportAsJson, exportReportAsPdf } from '../services/reportService';

export const Reports: React.FC = () => {
  const navigate = useNavigate();
  const { activeReport, history, selectReportFromHistory, selectedReportId } = useApp();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Optimization Report</h1>
          <p className="page-description">
            Comprehensive exportable report for{' '}
            <strong>{activeReport.profile.fullName || 'Current Profile'}</strong> (
            {INDUSTRY_DATABASE[activeReport.targetIndustry].name}).
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/history')}
          >
            <HistoryIcon size={16} />
            <span>Previous Reports ({history.length})</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => exportReportAsJson(activeReport)}
          >
            <FileJson size={16} />
            <span>Download JSON</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => exportReportAsPdf(activeReport)}
          >
            <Download size={16} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Report Selector if History Exists */}
      {history.length > 0 && (
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <label htmlFor="report-switcher" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
              Active Report Snapshot:
            </label>
            <select
              id="report-switcher"
              className="form-select"
              style={{ maxWidth: 420 }}
              value={selectedReportId || 'live'}
              onChange={(e) => {
                if (e.target.value === 'live') {
                  selectReportFromHistory('');
                } else {
                  selectReportFromHistory(e.target.value);
                }
              }}
            >
              <option value="live">Live Active Profile ({activeReport.overallScore.finalScore}/100)</option>
              {history.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.profile.fullName || 'Unnamed'} — {item.overallScore.finalScore}/100 (
                  {new Date(item.analyzedAt).toLocaleString()})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Executive Summary Banner */}
      <div className="grid grid-4">
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Overall Profile Score</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>
            {activeReport.overallScore.finalScore}/100
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Profile Completeness</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>
            {activeReport.completeness.percentage}%
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Est. Visibility Score</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>
            {activeReport.visibilityScore.totalScore}/100
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Recommendations</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 4 }}>
            {activeReport.recommendations.length}
          </div>
        </div>
      </div>

      {/* User Profile Details */}
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 12 }}>
          <FileText size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          User Profile Details
        </h2>
        <div className="grid grid-2" style={{ fontSize: '0.9rem' }}>
          <div>
            <strong>Name:</strong> {activeReport.profile.fullName || 'N/A'}
          </div>
          <div>
            <strong>Headline:</strong> {activeReport.profile.headline || 'N/A'}
          </div>
          <div>
            <strong>Target Role:</strong> {activeReport.profile.targetRole || 'N/A'}
          </div>
          <div>
            <strong>Target Industry:</strong> {INDUSTRY_DATABASE[activeReport.targetIndustry].name}
          </div>
          <div>
            <strong>Email:</strong> {activeReport.profile.email || 'N/A'}
          </div>
          <div>
            <strong>Location:</strong> {activeReport.profile.location || 'N/A'}
          </div>
        </div>
      </div>

      {/* Keywords & Skills Summary */}
      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Extracted Keywords &amp; Industry Match</h2>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
              Matched Industry Keywords
            </div>
            <div className="tag-list">
              {activeReport.nlp.industryKeywordsFound.length === 0 ? (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>None</span>
              ) : (
                activeReport.nlp.industryKeywordsFound.map((k) => (
                  <SkillTag key={k} label={k} variant="present" />
                ))
              )}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
              Top Extracted Terms
            </div>
            <div className="tag-list">
              {activeReport.nlp.topKeywords.slice(0, 12).map((kw) => (
                <SkillTag key={kw.normalized} label={`${kw.term} (${kw.count})`} variant="neutral" />
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Skills Breakdown</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Technical Skills ({activeReport.skills.presentTechnicalSkills.length})
              </div>
              <div className="tag-list">
                {activeReport.skills.presentTechnicalSkills.map((s) => (
                  <SkillTag key={s} label={s} variant="present" />
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Soft Skills ({activeReport.skills.presentSoftSkills.length})
              </div>
              <div className="tag-list">
                {activeReport.skills.presentSoftSkills.map((s) => (
                  <SkillTag key={s} label={s} variant="industry" />
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Suggested Missing Technical Skills
              </div>
              <div className="tag-list">
                {activeReport.skills.missingTechnicalSkills.map((s) => (
                  <SkillTag key={s} label={s} variant="missing" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Headline Suggestions & Summary Improvements */}
      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Suggested Headlines</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeReport.headlineSuggestions.map((hl) => (
              <div
                key={hl.id}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'var(--bg-surface-alt)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                  {hl.style}
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{hl.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Summary Improvement</h2>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>Original</div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
            {activeReport.summaryOptimization.originalSummary || 'No original summary provided.'}
          </p>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
            Optimized Version
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
            {activeReport.summaryOptimization.improvedSummary}
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>
          Detailed Recommendations
        </h2>
        <div className="grid grid-2">
          {activeReport.recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>
    </div>
  );
};
