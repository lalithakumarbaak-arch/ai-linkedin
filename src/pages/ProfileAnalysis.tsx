import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, Info, UserPen, XCircle } from 'lucide-react';
import { RecommendationCard } from '../components/RecommendationCard';
import { ScoreChart } from '../components/ScoreChart';
import { useApp } from '../context/AppContext';
import { RecommendationPriority } from '../types/analysis';

export const ProfileAnalysis: React.FC = () => {
  const navigate = useNavigate();
  const { activeReport, analyzeAndSave } = useApp();
  const [priorityFilter, setPriorityFilter] = useState<'All' | RecommendationPriority>('All');

  const { completeness, overallScore, visibilityScore, nlp, recommendations } = activeReport;

  const filteredRecs =
    priorityFilter === 'All'
      ? recommendations
      : recommendations.filter((r) => r.priority === priorityFilter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Analysis &amp; Scoring</h1>
          <p className="page-description">
            Detailed evaluation for <strong>{activeReport.profile.fullName || 'Current Profile'}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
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
            className="btn btn-primary"
            onClick={() => analyzeAndSave()}
          >
            <span>Save Snapshot to History</span>
          </button>
        </div>
      </div>

      {/* Score Charts Row */}
      <div className="grid grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <ScoreChart
            score={completeness.percentage}
            label="Profile Completeness"
            sublabel={`${completeness.passedCount} / ${completeness.totalCriteria} criteria passed`}
          />
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <ScoreChart
            score={overallScore.finalScore}
            label="Overall Profile Score"
            sublabel="Completeness × 0.6 + Bonuses (Max 100)"
            colorStart="#4f46e5"
            colorEnd="#9333ea"
          />
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <ScoreChart
            score={visibilityScore.totalScore}
            label="Estimated Visibility Score"
            sublabel={visibilityScore.label}
            colorStart="#0284c7"
            colorEnd="#2563eb"
          />
        </div>
      </div>

      {/* Overall Score Formula Breakdown */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Overall Profile Score Formula Breakdown</h2>
            <p className="card-subtitle">
              Final Score = (Completeness × 0.6) + Keyword Bonus + Skills Bonus + Experience Bonus (capped at 100)
            </p>
          </div>
          <span className="skill-tag skill-tag--industry" style={{ fontSize: '0.9rem' }}>
            Total: {overallScore.finalScore} / 100
          </span>
        </div>

        <div className="grid grid-4">
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Initial Score (60%)</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 4 }}>
              {overallScore.initialScore} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ 60</span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {completeness.percentage}% × 0.6
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Keyword Bonus</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 4 }}>
              +{overallScore.keywordBonus} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ 20</span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              2 pts × {overallScore.breakdown.relevantKeywordCount} relevant keywords
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Skills Bonus</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 4 }}>
              +{overallScore.skillsBonus} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ 10</span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {overallScore.breakdown.totalSkillCount} skills (5+ = 5 pts, 10+ = 10 pts)
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-surface-alt)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Experience Bonus</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800, marginTop: 4 }}>
              +{overallScore.experienceBonus} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ 5</span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {overallScore.breakdown.experienceCount} experience entries (3+ = 5 pts)
            </div>
          </div>
        </div>
      </div>

      {/* 8 Completeness Criteria + Visibility Score Breakdown */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">8 Completeness Criteria</h2>
              <p className="card-subtitle">Each criterion contributes 12.5% to completeness</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {completeness.criteria.map((c) => (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--bg-surface-alt)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {c.points === 1 ? (
                    <CheckCircle2 size={18} color="var(--success-text)" />
                  ) : c.points > 0 ? (
                    <Info size={18} color="var(--warning-text)" />
                  ) : (
                    <XCircle size={18} color="var(--danger-text)" />
                  )}
                  <div>
                    <div style={{ fontSize: '0.87rem', fontWeight: 600 }}>{c.label}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{c.detail}</div>
                  </div>
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                  {c.points}/{c.maxPoints}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Estimated Profile Visibility Score */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Eye size={18} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Estimated Visibility Score Breakdown
              </h2>
              <p className="card-subtitle">
                Note: This is an estimated visibility score based on profile completeness &amp; NLP
                signals, not an actual LinkedIn search ranking.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {visibilityScore.categories.map((cat) => {
              const pct = Math.round((cat.score / cat.maxScore) * 100);
              return (
                <div key={cat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600, marginBottom: 4 }}>
                    <span>{cat.name}</span>
                    <span>
                      {cat.score} / {cat.maxScore}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {cat.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Headline & Summary NLP Quality */}
      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 8 }}>Headline Quality Analysis</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span className="skill-tag skill-tag--industry">Score: {nlp.headlineQuality.score}/100</span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Length: {nlp.headlineQuality.length} chars • Keywords matched: {nlp.headlineQuality.keywordMatches}
            </span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {nlp.headlineQuality.feedback}
          </p>
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 8 }}>Summary Quality Analysis</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <span className="skill-tag skill-tag--industry">Score: {nlp.summaryQuality.score}/100</span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Length: {nlp.summaryQuality.length} chars • Sentences: {nlp.summaryQuality.sentenceCount}
            </span>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {nlp.summaryQuality.feedback}
          </p>
        </div>
      </div>

      {/* Prioritized Recommendations */}
      <div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              Optimization Recommendations ({filteredRecs.length})
            </h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Prioritized actions tailored to your current profile gaps.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {(['All', 'High', 'Medium', 'Low'] as const).map((level) => (
              <button
                key={level}
                type="button"
                className={`btn btn-sm ${priorityFilter === level ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setPriorityFilter(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-2">
          {filteredRecs.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      </div>
    </div>
  );
};
