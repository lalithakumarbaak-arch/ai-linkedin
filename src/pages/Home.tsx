import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  GitCompare,
  Search,
  Sparkles,
  Target,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { loadSampleProfile, currentReport } = useApp();

  const handleLoadSampleAndGo = () => {
    loadSampleProfile();
    navigate('/dashboard');
  };

  const features = [
    {
      icon: Search,
      title: 'NLP Text & Keyword Engine',
      desc: 'Lowercasing, stopword filtering, word normalization, and TF-IDF relevance scoring across your entire profile.',
    },
    {
      icon: Target,
      title: 'Industry & Missing Skill Detection',
      desc: 'Matches your profile against curated AI/ML, Data Science, Software, Cloud, Cybersecurity, and DevOps benchmarks.',
    },
    {
      icon: BarChart3,
      title: 'Transparent Scoring Rubric',
      desc: '8-point completeness check, weighted Overall Score (/100), and 6-factor Estimated Visibility Score.',
    },
    {
      icon: Sparkles,
      title: 'AI Headline & Summary Tools',
      desc: 'Generate tailored headlines and factual summary improvements strictly from your verified credentials.',
    },
    {
      icon: GitCompare,
      title: 'TF-IDF Competitor Comparison',
      desc: 'Compare two manually entered profiles with cosine similarity, shared skills, and keyword gaps.',
    },
    {
      icon: FileText,
      title: 'PDF & JSON Report Exports',
      desc: 'Download executive optimization reports and track your improvement across LocalStorage history.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {/* Hero Section */}
      <section
        className="card"
        style={{
          background: 'var(--brand-gradient)',
          color: '#ffffff',
          border: 'none',
          padding: '38px 34px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: 780, position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.16)',
              padding: '6px 14px',
              borderRadius: 999,
              fontSize: '0.8rem',
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            <Sparkles size={14} />
            <span>Data Alcott Systems • AI &amp; Data Science Internship • Task AI-RP-009</span>
          </div>

          <h1
            style={{
              color: '#ffffff',
              fontSize: 'clamp(1.8rem, 3.3vw, 2.6rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              marginBottom: 14,
            }}
          >
            Optimize Your LinkedIn Profile with Transparent NLP Intelligence
          </h1>

          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '1.02rem',
              lineHeight: 1.65,
              marginBottom: 24,
            }}
          >
            Analyze keyword density, detect missing industry-specific skills, benchmark against peer
            profiles using TF-IDF cosine similarity, and generate accurate headlines and summaries
            without fabricated claims.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn"
              onClick={() => navigate('/profile-input')}
              style={{
                background: '#ffffff',
                color: '#1d4ed8',
                fontWeight: 700,
              }}
            >
              <span>Enter Profile Data</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="btn"
              onClick={handleLoadSampleAndGo}
              style={{
                background: 'rgba(255,255,255,0.18)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.35)',
              }}
            >
              <Wand2 size={16} />
              <span>Load Sample Profile (John Doe)</span>
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'transparent',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.35)',
              }}
            >
              <span>Open Dashboard ({currentReport.overallScore.finalScore}/100)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section>
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Core Platform Capabilities</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 3 }}>
            100% client-side TypeScript NLP pipeline — no paid APIs or external scraping required.
          </p>
        </div>

        <div className="grid grid-3">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: 'var(--info-bg)',
                    color: 'var(--brand-blue)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={20} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{feat.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Internship Metadata Strip */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              Project Governance &amp; Ethical AI Principles
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Domain: Resume &amp; Placement Solutions NLP • Student Code: DAS015039 • Task ID: AI-RP-009
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <span className="skill-tag skill-tag--present">
              <CheckCircle2 size={13} /> Zero Fabricated Credentials
            </span>
            <span className="skill-tag skill-tag--present">
              <CheckCircle2 size={13} /> Deterministic Scoring
            </span>
            <span className="skill-tag skill-tag--present">
              <CheckCircle2 size={13} /> No LinkedIn Scraping
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
