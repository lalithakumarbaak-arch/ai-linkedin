import React from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';
import { INDUSTRY_DATABASE, INDUSTRY_LIST } from '../data/industryKeywords';
import { IndustryId } from '../types/profile';

export const MissingSkills: React.FC = () => {
  const { profile, setProfile, currentReport } = useApp();
  const { skills } = currentReport;
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];

  const handleQuickAddTechnical = (skill: string) => {
    setProfile((prev) => ({
      ...prev,
      technicalSkills: Array.from(new Set([...prev.technicalSkills, skill])),
    }));
  };

  const handleQuickAddSoft = (skill: string) => {
    setProfile((prev) => ({
      ...prev,
      softSkills: Array.from(new Set([...prev.softSkills, skill])),
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Skill Extraction &amp; Missing Skill Detection</h1>
          <p className="page-description">
            Industry-aligned skill coverage for <strong>{industry.name}</strong>
            {profile.targetRole ? ` (${profile.targetRole})` : ''}.
          </p>
        </div>

        <div className="form-group" style={{ minWidth: 240 }}>
          <label className="form-label" htmlFor="skill-industry">
            Target Industry
          </label>
          <select
            id="skill-industry"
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

      {/* Mandatory disclaimer */}
      <div className="alert alert-warning">
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Important Guidance:</strong> Missing skills listed below are{' '}
          <strong>industry-relevant suggestions</strong> based on your selected industry and target
          role—they are <strong>not mandatory qualifications</strong>. Only add skills to your
          profile that you genuinely possess or are actively building.
        </div>
      </div>

      {/* Alignment Summary Bar */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <h2 className="card-title">Relevant Industry Skill Alignment</h2>
            <p className="card-subtitle">
              {skills.allDetectedSkills.length} total skills detected across your profile
            </p>
          </div>
          <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-blue)' }}>
            {skills.skillMatchPercentage}%
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${skills.skillMatchPercentage}%` }} />
        </div>
      </div>

      {/* Present vs Missing Technical & Soft Skills */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={18} color="var(--success-text)" />
                Present Technical Skills ({skills.presentTechnicalSkills.length})
              </h2>
              <p className="card-subtitle">Listed explicitly or detected in your profile text</p>
            </div>
          </div>
          <div className="tag-list">
            {skills.presentTechnicalSkills.length === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                No technical skills detected yet.
              </span>
            ) : (
              skills.presentTechnicalSkills.map((sk) => (
                <SkillTag key={sk} label={sk} variant="present" />
              ))
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={18} color="var(--warning-text)" />
                Suggested Missing Technical Skills ({skills.missingTechnicalSkills.length})
              </h2>
              <p className="card-subtitle">
                Click + to add if you already know the skill
              </p>
            </div>
          </div>
          <div className="tag-list">
            {skills.missingTechnicalSkills.length === 0 ? (
              <span style={{ color: 'var(--success-text)', fontSize: '0.88rem' }}>
                All core technical skills for {industry.name} are covered!
              </span>
            ) : (
              skills.missingTechnicalSkills.map((sk) => (
                <SkillTag
                  key={sk}
                  label={sk}
                  variant="missing"
                  onAdd={() => handleQuickAddTechnical(sk)}
                />
              ))
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={18} color="var(--success-text)" />
                Present Soft Skills ({skills.presentSoftSkills.length})
              </h2>
              <p className="card-subtitle">Communication and workplace strengths identified</p>
            </div>
          </div>
          <div className="tag-list">
            {skills.presentSoftSkills.length === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                No soft skills detected yet.
              </span>
            ) : (
              skills.presentSoftSkills.map((sk) => (
                <SkillTag key={sk} label={sk} variant="present" />
              ))
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={18} color="var(--warning-text)" />
                Suggested Missing Soft Skills ({skills.missingSoftSkills.length})
              </h2>
              <p className="card-subtitle">
                Recommended interpersonal skills for {industry.name}
              </p>
            </div>
          </div>
          <div className="tag-list">
            {skills.missingSoftSkills.length === 0 ? (
              <span style={{ color: 'var(--success-text)', fontSize: '0.88rem' }}>
                All recommended soft skills for {industry.name} are covered!
              </span>
            ) : (
              skills.missingSoftSkills.map((sk) => (
                <SkillTag
                  key={sk}
                  label={sk}
                  variant="missing"
                  onAdd={() => handleQuickAddSoft(sk)}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Full Relevant Industry Skill Benchmark */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Relevant {industry.name} Skill Benchmark</h2>
            <p className="card-subtitle">
              Core technical and soft skills associated with {industry.name} roles
            </p>
          </div>
        </div>
        <div className="tag-list">
          {skills.relevantIndustrySkills.map((sk) => {
            const hasIt = skills.allDetectedSkills.some(
              (present) => present.toLowerCase() === sk.toLowerCase()
            );
            return (
              <SkillTag
                key={sk}
                label={sk}
                variant={hasIt ? 'present' : 'industry'}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
