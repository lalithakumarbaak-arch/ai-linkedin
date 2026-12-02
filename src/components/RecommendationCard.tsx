import React from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { RecommendationItem } from '../types/analysis';

interface RecommendationCardProps {
  recommendation: RecommendationItem;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  const badgeClass =
    recommendation.priority === 'High'
      ? 'badge badge-high'
      : recommendation.priority === 'Medium'
        ? 'badge badge-medium'
        : 'badge badge-low';

  const Icon =
    recommendation.priority === 'High'
      ? AlertTriangle
      : recommendation.priority === 'Medium'
        ? Info
        : CheckCircle2;

  return (
    <div
      className="card"
      style={{
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={badgeClass}>
            <Icon size={12} />
            {recommendation.priority} Priority
          </span>
          <span className="skill-tag skill-tag--neutral">{recommendation.section}</span>
        </div>
      </div>

      <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{recommendation.title}</h3>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
        {recommendation.description}
      </p>

      <div
        style={{
          marginTop: 2,
          padding: '10px 12px',
          borderRadius: 10,
          background: 'var(--bg-surface-alt)',
          border: '1px solid var(--border-color)',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
        }}
      >
        <strong style={{ color: 'var(--text-primary)' }}>Why this matters: </strong>
        {recommendation.whyItMatters}
      </div>
    </div>
  );
};
