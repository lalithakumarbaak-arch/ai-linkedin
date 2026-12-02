import React, { useMemo, useState } from 'react';
import { GitCompare, ShieldCheck, Sparkles } from 'lucide-react';
import { ScoreChart } from '../components/ScoreChart';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';
import { EMPTY_PROFILE } from '../data/skillDatabase';
import { compareProfiles } from '../services/reportService';
import { LinkedInProfile } from '../types/profile';

const BENCHMARK_COMPETITOR: LinkedInProfile = {
  ...EMPTY_PROFILE,
  fullName: 'Benchmark Candidate (Sample)',
  headline: 'Junior Data Scientist | Python | SQL | Predictive Modeling | TensorFlow',
  summary:
    'Data Science graduate specializing in Predictive Modeling, Statistics, Data Visualization, and Business Intelligence. Built end-to-end machine learning pipelines in Python and SQL and deployed analytics dashboards for business stakeholders.',
  targetIndustry: 'data_science',
  targetRole: 'Junior Data Scientist',
  experienceLevel: 'entry',
  experiences: [
    {
      id: 'comp-exp-1',
      jobTitle: 'Data Science Intern',
      companyName: 'InsightWorks',
      description:
        'Developed predictive modeling workflows using Python, Scikit-learn, and Data Visualization tools.',
      yearsOfExperience: '1',
    },
    {
      id: 'comp-exp-2',
      jobTitle: 'Data Analyst Intern',
      companyName: 'CloudMetrics',
      description:
        'Queried Big Data warehouses in SQL and built Business Intelligence dashboards.',
      yearsOfExperience: '0.5',
    },
    {
      id: 'comp-exp-3',
      jobTitle: 'Research Assistant',
      companyName: 'University AI Lab',
      description: 'Applied statistical modeling and deep learning benchmarks with TensorFlow.',
      yearsOfExperience: '1',
    },
  ],
  education: [
    {
      id: 'comp-edu-1',
      degree: 'B.Tech in Data Science & Engineering',
      institution: 'State Technical University',
      graduationYear: '2025',
    },
  ],
  technicalSkills: ['Python', 'SQL', 'TensorFlow', 'Scikit-learn', 'AWS'],
  softSkills: ['Communication', 'Critical Thinking', 'Problem Solving', 'Teamwork'],
  certifications: [
    {
      id: 'comp-cert-1',
      name: 'Applied Data Science Specialization',
      issuingOrganization: 'Coursera',
    },
  ],
};

export const CompetitorAnalysis: React.FC = () => {
  const { profile } = useApp();
  const [compName, setCompName] = useState(BENCHMARK_COMPETITOR.fullName);
  const [compHeadline, setCompHeadline] = useState(BENCHMARK_COMPETITOR.headline);
  const [compSummary, setCompSummary] = useState(BENCHMARK_COMPETITOR.summary);
  const [compSkillsText, setCompSkillsText] = useState(
    [...BENCHMARK_COMPETITOR.technicalSkills, ...BENCHMARK_COMPETITOR.softSkills].join(', ')
  );
  const [compExpTitles, setCompExpTitles] = useState(
    BENCHMARK_COMPETITOR.experiences.map((e) => `${e.jobTitle} | ${e.description}`).join('\n')
  );
  const [compDegree, setCompDegree] = useState(BENCHMARK_COMPETITOR.education[0]?.degree || '');
  const [compCert, setCompCert] = useState(BENCHMARK_COMPETITOR.certifications[0]?.name || '');

  const competitorProfile: LinkedInProfile = useMemo(() => {
    const parsedSkills = compSkillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedExp = compExpTitles
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [title, desc] = line.split('|').map((p) => p.trim());
        return {
          id: `comp-dyn-${i}`,
          jobTitle: title || 'Role',
          companyName: 'Sample Organization',
          description: desc || '',
          yearsOfExperience: '1',
        };
      });

    return {
      ...EMPTY_PROFILE,
      fullName: compName || 'Comparison Profile',
      headline: compHeadline,
      summary: compSummary,
      targetIndustry: profile.targetIndustry,
      technicalSkills: parsedSkills,
      softSkills: [],
      experiences: parsedExp,
      education: compDegree.trim()
        ? [{ id: 'comp-edu', degree: compDegree.trim(), institution: 'University', graduationYear: '' }]
        : [],
      certifications: compCert.trim()
        ? [{ id: 'comp-cert', name: compCert.trim(), issuingOrganization: 'Issuer' }]
        : [],
    };
  }, [compName, compHeadline, compSummary, compSkillsText, compExpTitles, compDegree, compCert, profile.targetIndustry]);

  const comparison = useMemo(
    () => compareProfiles(profile, competitorProfile),
    [profile, competitorProfile]
  );

  const loadBenchmark = () => {
    setCompName(BENCHMARK_COMPETITOR.fullName);
    setCompHeadline(BENCHMARK_COMPETITOR.headline);
    setCompSummary(BENCHMARK_COMPETITOR.summary);
    setCompSkillsText(
      [...BENCHMARK_COMPETITOR.technicalSkills, ...BENCHMARK_COMPETITOR.softSkills].join(', ')
    );
    setCompExpTitles(
      BENCHMARK_COMPETITOR.experiences.map((e) => `${e.jobTitle} | ${e.description}`).join('\n')
    );
    setCompDegree(BENCHMARK_COMPETITOR.education[0]?.degree || '');
    setCompCert(BENCHMARK_COMPETITOR.certifications[0]?.name || '');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Competitor / Benchmark Comparison</h1>
          <p className="page-description">
            Compare your profile against another manually entered sample profile using TF-IDF
            vectorization and cosine similarity.
          </p>
        </div>

        <button type="button" className="btn btn-secondary" onClick={loadBenchmark}>
          <Sparkles size={16} />
          <span>Reset to Benchmark Sample</span>
        </button>
      </div>

      <div className="alert">
        <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          Privacy &amp; Ethics: Enter anonymized or sample profiles manually. This tool never
          scrapes LinkedIn or collects private user data.
        </span>
      </div>

      {/* Comparison Metrics */}
      <div className="grid grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <ScoreChart
            score={comparison.cosineSimilarity}
            label="TF-IDF Cosine Similarity"
            sublabel="Textual overlap between both profiles"
            colorStart="#0ea5e9"
            colorEnd="#6366f1"
          />
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
          <h2 className="card-title">
            <GitCompare size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Score Comparison
          </h2>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: 4 }}>
              <span>Your Overall Score ({profile.fullName || 'You'})</span>
              <strong>{comparison.userReport.overallScore.finalScore}/100</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${comparison.userReport.overallScore.finalScore}%` }}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: 4 }}>
              <span>Comparison Profile ({competitorProfile.fullName})</span>
              <strong>{comparison.competitorReport.overallScore.finalScore}/100</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${comparison.competitorReport.overallScore.finalScore}%`,
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
          <h2 className="card-title">Completeness &amp; Experience</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Your Completeness</span>
            <strong>{comparison.userReport.completeness.percentage}%</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Comparison Completeness</span>
            <strong>{comparison.competitorReport.completeness.percentage}%</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
            <span>Your Experience Entries</span>
            <strong>{comparison.userReport.overallScore.breakdown.experienceCount}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
            <span>Comparison Experience Entries</span>
            <strong>{comparison.competitorReport.overallScore.breakdown.experienceCount}</strong>
          </div>
        </div>
      </div>

      {/* Similarities & Differences */}
      <div className="grid grid-2">
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Skill Differences &amp; Overlap</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Shared Skills ({comparison.sharedSkills.length})
              </div>
              <div className="tag-list">
                {comparison.sharedSkills.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.sharedSkills.map((s) => (
                    <SkillTag key={s} label={s} variant="present" />
                  ))
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Unique to Your Profile ({comparison.userOnlySkills.length})
              </div>
              <div className="tag-list">
                {comparison.userOnlySkills.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.userOnlySkills.map((s) => (
                    <SkillTag key={s} label={s} variant="industry" />
                  ))
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Only in Comparison Profile ({comparison.competitorOnlySkills.length})
              </div>
              <div className="tag-list">
                {comparison.competitorOnlySkills.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.competitorOnlySkills.map((s) => (
                    <SkillTag key={s} label={s} variant="missing" />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title" style={{ marginBottom: 12 }}>Industry Keyword Comparison</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Shared Industry Keywords ({comparison.sharedKeywords.length})
              </div>
              <div className="tag-list">
                {comparison.sharedKeywords.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.sharedKeywords.map((k) => (
                    <SkillTag key={k} label={k} variant="present" />
                  ))
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Your Unique Keywords ({comparison.userOnlyKeywords.length})
              </div>
              <div className="tag-list">
                {comparison.userOnlyKeywords.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.userOnlyKeywords.map((k) => (
                    <SkillTag key={k} label={k} variant="industry" />
                  ))
                )}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                Comparison Profile Only ({comparison.competitorOnlyKeywords.length})
              </div>
              <div className="tag-list">
                {comparison.competitorOnlyKeywords.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None</span>
                ) : (
                  comparison.competitorOnlyKeywords.map((k) => (
                    <SkillTag key={k} label={k} variant="missing" />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editable Comparison Profile Input */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Edit Comparison Sample Profile</h2>
            <p className="card-subtitle">
              Update any field below to recalculate TF-IDF cosine similarity and gaps in real time
            </p>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">Sample Name</label>
            <input
              className="form-input"
              value={compName}
              onChange={(e) => setCompName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Headline</label>
            <input
              className="form-input"
              value={compHeadline}
              onChange={(e) => setCompHeadline(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Skills (comma-separated)</label>
            <input
              className="form-input"
              value={compSkillsText}
              onChange={(e) => setCompSkillsText(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Education Degree</label>
            <input
              className="form-input"
              value={compDegree}
              onChange={(e) => setCompDegree(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Summary</label>
            <textarea
              className="form-textarea"
              value={compSummary}
              onChange={(e) => setCompSummary(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Experience Lines (Title | Description, one per line)</label>
            <textarea
              className="form-textarea"
              value={compExpTitles}
              onChange={(e) => setCompExpTitles(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
