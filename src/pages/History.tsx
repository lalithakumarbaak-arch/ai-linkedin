import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, FileText, History as HistoryIcon, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INDUSTRY_DATABASE } from '../data/industryKeywords';

export const History: React.FC = () => {
  const navigate = useNavigate();
  const { history, selectReportFromHistory, deleteHistoryReport, clearHistory } = useApp();

  const handleViewReport = (id: string) => {
    selectReportFromHistory(id);
    navigate('/reports');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analysis History</h1>
          <p className="page-description">
            Previous profile evaluations persisted in your browser&apos;s LocalStorage.
          </p>
        </div>

        {history.length > 0 && (
          <button type="button" className="btn btn-danger" onClick={clearHistory}>
            <Trash2 size={16} />
            <span>Clear All History</span>
          </button>
        )}
      </div>

      <div className="card">
        {history.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '36px 16px', color: 'var(--text-muted)' }}>
            <HistoryIcon size={36} style={{ marginBottom: 10, opacity: 0.6 }} />
            <div style={{ fontWeight: 700, fontSize: '1.02rem', color: 'var(--text-primary)' }}>
              No analysis history yet
            </div>
            <p style={{ fontSize: '0.88rem', marginTop: 6, marginBottom: 16 }}>
              Save an analysis from the Profile Input or Profile Analysis page to track progress.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/profile-input')}
            >
              Go to Profile Input
            </button>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Analysis Date</th>
                  <th>Profile Name</th>
                  <th>Target Industry</th>
                  <th>Overall Score</th>
                  <th>Completeness</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{new Date(item.analyzedAt).toLocaleString()}</td>
                    <td style={{ fontWeight: 700 }}>
                      {item.profile.fullName || 'Unnamed Profile'}
                    </td>
                    <td>{INDUSTRY_DATABASE[item.targetIndustry].name}</td>
                    <td>
                      <span className="skill-tag skill-tag--industry">
                        {item.overallScore.finalScore}/100
                      </span>
                    </td>
                    <td>{item.completeness.percentage}%</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleViewReport(item.id)}
                        >
                          <Eye size={14} />
                          <span>View Report</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            selectReportFromHistory(item.id);
                            navigate('/profile-analysis');
                          }}
                        >
                          <FileText size={14} />
                          <span>Scores</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteHistoryReport(item.id)}
                          aria-label={`Delete report for ${item.profile.fullName}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
