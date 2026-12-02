import React from 'react';
import { FileSearch, Layers, Sparkles } from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';
import { INDUSTRY_DATABASE, INDUSTRY_LIST } from '../data/industryKeywords';
import { compareWithIndustryKeywords } from '../services/keywordService';
import { IndustryId } from '../types/profile';

export const KeywordAnalysis: React.FC = () => {
  const { profile, setProfile, currentReport } = useApp();
  const { nlp } = currentReport;
  const industryComparison = compareWithIndustryKeywords(profile);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">NLP &amp; Keyword Analysis</h1>
          <p className="page-description">
            Tokenization, stopword removal, word normalization, and TF-IDF relevance compared
            against <strong>{INDUSTRY_DATABASE[profile.targetIndustry].name}</strong>.
          </p>
        </div>

        <div className="form-group" style={{ minWidth: 240 }}>
          <label className="form-label" htmlFor="kw-industry-select">
            Target Industry Benchmark
          </label>
          <select
            id="kw-industry-select"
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
      </div>

      {/* NLP Preprocessing Metrics */}
      <div className="grid grid-4">
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Words Tokenized</div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 6 }}>{nlp.wordCount}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Across {nlp.sentenceCount} sentences
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>After Stopword Removal</div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 6 }}>
            {nlp.tokensAfterStopwords}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Meaningful content tokens
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unique Normalized Terms</div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 6 }}>
            {nlp.uniqueTokenCount}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Stemmed / canonical roots
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Industry Keyword Match</div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, marginTop: 6 }}>
            {industryComparison.matchPercentage}%
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            {industryComparison.matchedKeywords.length} of{' '}
            {industryComparison.totalIndustryKeywords} matched
          </div>
        </div>
      </div>

      {/* Categorized Keyword Panels */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Sparkles size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Industry Keywords ({industryComparison.industryName})
              </h2>
              <p className="card-subtitle">Matched vs missing domain terms</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Matched Industry Keywords ({industryComparison.matchedKeywords.length})
              </div>
              <div className="tag-list">
                {industryComparison.matchedKeywords.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    None detected yet.
                  </span>
                ) : (
                  industryComparison.matchedKeywords.map((kw) => (
                    <SkillTag key={kw} label={kw} variant="present" />
                  ))
                )}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Missing Industry Keywords ({industryComparison.missingKeywords.length})
              </div>
              <div className="tag-list">
                {industryComparison.missingKeywords.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--success-text)' }}>
                    Full coverage of target industry keywords!
                  </span>
                ) : (
                  industryComparison.missingKeywords.map((kw) => (
                    <SkillTag key={kw} label={kw} variant="missing" />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Layers size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
                Detected Skill Keywords by Category
              </h2>
              <p className="card-subtitle">Extracted via boundary-aware NLP pattern matching</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Technical Skills Identified ({nlp.technicalKeywordsFound.length})
              </div>
              <div className="tag-list">
                {nlp.technicalKeywordsFound.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    No technical skills detected yet.
                  </span>
                ) : (
                  nlp.technicalKeywordsFound.map((sk) => (
                    <SkillTag key={sk} label={sk} variant="industry" />
                  ))
                )}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                Soft Skills Identified ({nlp.softKeywordsFound.length})
              </div>
              <div className="tag-list">
                {nlp.softKeywordsFound.length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    No soft skills detected yet.
                  </span>
                ) : (
                  nlp.softKeywordsFound.map((sk) => (
                    <SkillTag key={sk} label={sk} variant="present" />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Extracted Keywords TF-IDF Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <FileSearch size={17} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Top Extracted Keywords (TF-IDF Relevance)
            </h2>
            <p className="card-subtitle">
              Ranked after lowercasing, punctuation removal, stopword filtering, and normalization
            </p>
          </div>
        </div>

        {nlp.topKeywords.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Add profile text to view TF-IDF keyword extraction.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Normalized Form</th>
                  <th>Category</th>
                  <th>Frequency</th>
                  <th>TF-IDF Weight</th>
                </tr>
              </thead>
              <tbody>
                {nlp.topKeywords.map((item) => (
                  <tr key={item.normalized}>
                    <td style={{ fontWeight: 600 }}>{item.term}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{item.normalized}</td>
                    <td>
                      <span
                        className={`skill-tag ${
                          item.category === 'industry'
                            ? 'skill-tag--industry'
                            : item.category === 'technical'
                              ? 'skill-tag--present'
                              : 'skill-tag--neutral'
                        }`}
                      >
                        {item.category}
                      </span>
                    </td>
                    <td>{item.count}</td>
                    <td>{item.tfidfScore.toFixed(4)}</td>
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
