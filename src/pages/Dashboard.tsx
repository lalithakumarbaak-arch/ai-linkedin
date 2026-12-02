import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  FileText,
  Sparkles,
  TrendingUp,
  UserPen,
  Users,
  Wand2,
} from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { RecommendationCard } from '../components/RecommendationCard';
import { ScoreChart } from '../components/ScoreChart';
import { useApp } from '../context/AppContext';
import { INDUSTRY_DATABASE } from '../data/industryKeywords';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { profile, currentReport, history, loadSampleProfile } = useApp();

  const totalAnalyzed = history.length;
  const averageScore =
    totalAnalyzed > 0
      ? Math.round(
          history.reduce((sum, item) => sum + item.overallScore.finalScore, 0) / totalAnalyzed
        )
      : currentReport.overallScore.finalScore;

  const missingSkillsCount =
    currentReport.skills.missingTechnicalSkills.length +
    currentReport.skills.missingSoftSkills.length;

  const recentHistory = history.slice(0, 6);
  const trendEntries = [...history].slice(0, 8).reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Welcome Banner */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back{profile.fullName ? `, ${profile.fullName}` : ''}
          </h1>
          <p className="page-description">
            Target Industry:{' '}
            <strong>{INDUSTRY_DATABASE[profile.targetIndustry].name}</strong> • Real-time NLP
            profile readiness &amp; optimization overview.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/profile-input')}
          >
            <UserPen size={16} />
            <span>Edit Profile</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadSampleProfile}
          >
            <Sparkles size={16} />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/profile-analysis')}
          >
            <BarChart3 size={16} />
            <span>Full Analysis</span>
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-4">
        <DashboardCard
          title="Total Profiles Analyzed"
          value={totalAnalyzed}
          subtitle="Saved in LocalStorage history"
          icon={<Users size={19} />}
        />
        <DashboardCard
          title="Average Profile Score"
          value={`${averageScore}/100`}
          subtitle={`Current profile: ${currentReport.overallScore.finalScore}/100`}
          icon={<Award size={19} />}
          accentColor="var(--brand-purple)"
          progress={averageScore}
        />
        <DashboardCard
          title="Profile Completeness"
          value={`${currentReport.completeness.percentage}%`}
          subtitle={`${currentReport.completeness.passedCount} of ${currentReport.completeness.totalCriteria} criteria met`}
          icon={<TrendingUp size={19} />}
          progress={currentReport.completeness.percentage}
        />
        <DashboardCard
          title="Missing Suggested Skills"
          value={missingSkillsCount}
          subtitle={`${currentReport.skills.missingTechnicalSkills.length} technical • ${currentReport.skills.missingSoftSkills.length} soft`}
          icon={<AlertCircle size={19} />}
          accentColor="#d97706"
        />
      </div>

      {/* Charts + Quick Actions */}
      <div className="grid grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <ScoreChart
            score={currentReport.overallScore.finalScore}
            label="Overall Profile Score"
            sublabel={`Completeness (${currentReport.overallScore.initialScore}) + Bonuses (${currentReport.overallScore.keywordBonus + currentReport.overallScore.skillsBonus + currentReport.overallScore.experienceBonus})`}
          />
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
            <span>Completeness: {currentReport.completeness.percentage}%</span>
            <span>Visibility Est.: {currentReport.visibilityScore.totalScore}/100</span>
          </div>
        </div>

        {/* Profile Improvement Progress Chart */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="card-header" style={{ marginBottom: 10 }}>
            <div>
              <h2 className="card-title">Improvement Progress</h2>
              <p className="card-subtitle">Score trend across recent analyses</p>
            </div>
            <TrendingUp size={18} color="var(--brand-purple)" />
          </div>

          {trendEntries.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Run an analysis to visualize your score trend.
            </p>
          ) : (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 155, paddingTop: 12 }}>
              {trendEntries.map((entry, idx) => {
                const heightPct = Math.max(12, entry.overallScore.finalScore);
                return (
                  <div
                    key={entry.id}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 6,
                      height: '100%',
                      justifyContent: 'flex-end',
                    }}
                    title={`${entry.profile.fullName || 'Profile'}: ${entry.overallScore.finalScore}/100`}
                  >
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {entry.overallScore.finalScore}
                    </span>
                    <div
                      style={{
                        width: '100%',
                        maxWidth: 34,
                        height: `${heightPct}%`,
                        borderRadius: '8px 8px 4px 4px',
                        background: 'var(--brand-gradient)',
                        transition: 'height 0.4s ease',
                      }}
                    />
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      #{idx + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card-header" style={{ marginBottom: 4 }}>
            <div>
              <h2 className="card-title">Quick Actions</h2>
              <p className="card-subtitle">Jump directly to optimization workflows</p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ justifyContent: 'space-between' }}
            onClick={() => navigate('/keyword-analysis')}
          >
            <span>Inspect NLP Keywords</span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ justifyContent: 'space-between' }}
            onClick={() => navigate('/missing-skills')}
          >
            <span>Review Missing Skills ({missingSkillsCount})</span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ justifyContent: 'space-between' }}
            onClick={() => navigate('/headline-generator')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={15} /> AI Headline Generator
            </span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ justifyContent: 'space-between' }}
            onClick={() => navigate('/summary-optimizer')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Wand2 size={15} /> Optimize Summary
            </span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn btn-primary"
            style={{ justifyContent: 'space-between' }}
            onClick={() => navigate('/reports')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <FileText size={15} /> Download PDF / JSON Report
            </span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Top Priority Recommendations + Recent Analysis History */}
      <div className="grid grid-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Top Priority Recommendations</h2>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/profile-analysis')}
            >
              View All
            </button>
          </div>
          {currentReport.recommendations.slice(0, 3).map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Recent Analysis History</h2>
              <p className="card-subtitle">Latest snapshots stored in your browser</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/history')}
            >
              Manage History
            </button>
          </div>

          {recentHistory.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              No analyses recorded yet. Save a profile analysis to populate history.
            </p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Profile</th>
                    <th>Score</th>
                    <th>Completeness</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentHistory.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 600 }}>
                        {item.profile.fullName || 'Unnamed Profile'}
                      </td>
                      <td>
                        <span className="skill-tag skill-tag--industry">
                          {item.overallScore.finalScore}/100
                        </span>
                      </td>
                      <td>{item.completeness.percentage}%</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {new Date(item.analyzedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
