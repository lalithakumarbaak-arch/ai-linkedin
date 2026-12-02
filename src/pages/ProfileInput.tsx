import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  FileUp,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { useApp } from '../context/AppContext';
import { INDUSTRY_LIST } from '../data/industryKeywords';
import { SOFT_SKILLS_DB, TECHNICAL_SKILLS_DB } from '../data/skillDatabase';
import { extractTextFromPdf, parseResumeTextToProfile } from '../services/nlpService';
import { ExperienceLevel, IndustryId, LinkedInProfile } from '../types/profile';

interface ValidationErrors {
  fullName?: string;
  email?: string;
  linkedinUrl?: string;
}

export const ProfileInput: React.FC = () => {
  const navigate = useNavigate();
  const { profile, setProfile, analyzeAndSave, loadSampleProfile, resetProfile } = useApp();

  const [techInput, setTechInput] = useState('');
  const [softInput, setSoftInput] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [pdfStatus, setPdfStatus] = useState<string>('');
  const [pdfExtractedPreview, setPdfExtractedPreview] = useState<string>('');
  const [isExtractingPdf, setIsExtractingPdf] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');

  const updateField = <K extends keyof LinkedInProfile>(
    field: K,
    value: LinkedInProfile[K]
  ) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    if (field === 'fullName' || field === 'email' || field === 'linkedinUrl') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateProfile = (): boolean => {
    const nextErrors: ValidationErrors = {};
    if (!profile.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required before running and saving an analysis.';
    }
    if (profile.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (
      profile.linkedinUrl.trim() &&
      !/^https?:\/\/.+/i.test(profile.linkedinUrl.trim())
    ) {
      nextErrors.linkedinUrl = 'URL must start with http:// or https://';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleAnalyzeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateProfile()) return;
    analyzeAndSave(profile);
    setSaveNotice('Profile analyzed and saved to LocalStorage history!');
    setTimeout(() => navigate('/profile-analysis'), 400);
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfStatus('Please upload a valid .pdf resume file.');
      return;
    }

    setIsExtractingPdf(true);
    setPdfStatus('Extracting text from PDF...');
    try {
      const text = await extractTextFromPdf(file);
      if (!text) {
        setPdfStatus(
          'No selectable text found in this PDF (it may be a scanned image). Please enter fields manually.'
        );
      } else {
        const parsed = parseResumeTextToProfile(text, profile);
        setProfile((prev) => ({ ...prev, ...parsed }));
        setPdfExtractedPreview(text.slice(0, 700));
        setPdfStatus(
          `Extracted ${text.length} characters from "${file.name}" and populated matching skills/fields.`
        );
      }
    } catch (err) {
      console.error(err);
      setPdfStatus('Could not parse this PDF file. Please verify the file or enter details manually.');
    } finally {
      setIsExtractingPdf(false);
    }
  };

  // Experience handlers
  const addExperience = () => {
    updateField('experiences', [
      ...profile.experiences,
      {
        id: `exp-${Date.now()}`,
        jobTitle: '',
        companyName: '',
        description: '',
        yearsOfExperience: '',
      },
    ]);
  };

  const updateExperience = (
    id: string,
    key: 'jobTitle' | 'companyName' | 'description' | 'yearsOfExperience',
    val: string
  ) => {
    updateField(
      'experiences',
      profile.experiences.map((exp) => (exp.id === id ? { ...exp, [key]: val } : exp))
    );
  };

  const removeExperience = (id: string) => {
    updateField(
      'experiences',
      profile.experiences.filter((exp) => exp.id !== id)
    );
  };

  // Education handlers
  const addEducation = () => {
    updateField('education', [
      ...profile.education,
      {
        id: `edu-${Date.now()}`,
        degree: '',
        institution: '',
        graduationYear: '',
      },
    ]);
  };

  const updateEducation = (
    id: string,
    key: 'degree' | 'institution' | 'graduationYear',
    val: string
  ) => {
    updateField(
      'education',
      profile.education.map((edu) => (edu.id === id ? { ...edu, [key]: val } : edu))
    );
  };

  const removeEducation = (id: string) => {
    updateField(
      'education',
      profile.education.filter((edu) => edu.id !== id)
    );
  };

  // Certification handlers
  const addCertification = () => {
    updateField('certifications', [
      ...profile.certifications,
      {
        id: `cert-${Date.now()}`,
        name: '',
        issuingOrganization: '',
      },
    ]);
  };

  const updateCertification = (
    id: string,
    key: 'name' | 'issuingOrganization',
    val: string
  ) => {
    updateField(
      'certifications',
      profile.certifications.map((c) => (c.id === id ? { ...c, [key]: val } : c))
    );
  };

  const removeCertification = (id: string) => {
    updateField(
      'certifications',
      profile.certifications.filter((c) => c.id !== id)
    );
  };

  // Skill handlers
  const addTechSkill = (skillName: string) => {
    const trimmed = skillName.trim();
    if (!trimmed) return;
    if (profile.technicalSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) return;
    updateField('technicalSkills', [...profile.technicalSkills, trimmed]);
    setTechInput('');
  };

  const removeTechSkill = (skillName: string) => {
    updateField(
      'technicalSkills',
      profile.technicalSkills.filter((s) => s !== skillName)
    );
  };

  const addSoftSkill = (skillName: string) => {
    const trimmed = skillName.trim();
    if (!trimmed) return;
    if (profile.softSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) return;
    updateField('softSkills', [...profile.softSkills, trimmed]);
    setSoftInput('');
  };

  const removeSoftSkill = (skillName: string) => {
    updateField(
      'softSkills',
      profile.softSkills.filter((s) => s !== skillName)
    );
  };

  return (
    <form onSubmit={handleAnalyzeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Data Input &amp; Extraction</h1>
          <p className="page-description">
            Enter your LinkedIn details manually or extract text from a PDF resume. Data saves
            locally in your browser.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              loadSampleProfile();
              setErrors({});
              setSaveNotice('Loaded John Doe sample profile!');
            }}
          >
            <Sparkles size={16} />
            <span>Load Sample Profile</span>
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              resetProfile();
              setPdfExtractedPreview('');
              setPdfStatus('');
              setErrors({});
            }}
          >
            <RotateCcw size={16} />
            <span>Clear Form</span>
          </button>
          <button type="submit" className="btn btn-primary">
            <CheckCircle2 size={16} />
            <span>Analyze Profile</span>
          </button>
        </div>
      </div>

      {saveNotice && (
        <div className="alert alert-success">
          <CheckCircle2 size={18} />
          <span>{saveNotice}</span>
        </div>
      )}

      {/* Optional PDF Resume Upload */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Optional PDF Resume Text Extraction</h2>
            <p className="card-subtitle">
              Upload a text-based PDF resume to auto-extract email, LinkedIn URL, summary snippet,
              and matching skills locally.
            </p>
          </div>
          <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
            <FileUp size={15} />
            <span>{isExtractingPdf ? 'Extracting...' : 'Upload PDF Resume'}</span>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handlePdfUpload}
              disabled={isExtractingPdf}
              style={{ display: 'none' }}
            />
          </label>
        </div>

        {pdfStatus && (
          <div className="alert" style={{ marginBottom: pdfExtractedPreview ? 12 : 0 }}>
            <span>{pdfStatus}</span>
          </div>
        )}

        {pdfExtractedPreview && (
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: 'var(--bg-surface-alt)',
              border: '1px solid var(--border-color)',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              maxHeight: 140,
              overflowY: 'auto',
            }}
          >
            <strong>Extracted Text Preview: </strong>
            {pdfExtractedPreview}
          </div>
        )}
      </div>

      {/* Personal Info & Target Industry */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Personal Information &amp; Career Target</h2>
            <p className="card-subtitle">Core identity, headline, and industry targeting</p>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="fullName">
              Full Name *
            </label>
            <input
              id="fullName"
              className="form-input"
              value={profile.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="e.g., John Doe"
            />
            {errors.fullName && <span className="form-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="headline">
              Professional Headline
            </label>
            <input
              id="headline"
              className="form-input"
              value={profile.headline}
              onChange={(e) => updateField('headline', e.target.value)}
              placeholder="e.g., Data Science Student | Python | Machine Learning"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={profile.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="john.doe@example.com"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="location">
              Location
            </label>
            <input
              id="location"
              className="form-input"
              value={profile.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="e.g., Bengaluru, India"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="linkedinUrl">
              LinkedIn Profile URL
            </label>
            <input
              id="linkedinUrl"
              className="form-input"
              value={profile.linkedinUrl}
              onChange={(e) => updateField('linkedinUrl', e.target.value)}
              placeholder="https://linkedin.com/in/your-handle"
            />
            {errors.linkedinUrl && <span className="form-error">{errors.linkedinUrl}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="targetIndustry">
              Target Industry
            </label>
            <select
              id="targetIndustry"
              className="form-select"
              value={profile.targetIndustry}
              onChange={(e) => updateField('targetIndustry', e.target.value as IndustryId)}
            >
              {INDUSTRY_LIST.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="targetRole">
              Target Professional Role
            </label>
            <input
              id="targetRole"
              className="form-input"
              value={profile.targetRole}
              onChange={(e) => updateField('targetRole', e.target.value)}
              placeholder="e.g., Data Science Intern"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="experienceLevel">
              Experience Level
            </label>
            <select
              id="experienceLevel"
              className="form-select"
              value={profile.experienceLevel}
              onChange={(e) => updateField('experienceLevel', e.target.value as ExperienceLevel)}
            >
              <option value="student">Student / Intern</option>
              <option value="entry">Entry-Level (0–2 yrs)</option>
              <option value="mid">Mid-Level (2–5 yrs)</option>
              <option value="senior">Senior (5+ yrs)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Professional Summary (About Me)</h2>
            <p className="card-subtitle">
              Aim for &gt;200 characters for full completeness credit. Current length:{' '}
              <strong>{profile.summary.trim().length}</strong> characters.
            </p>
          </div>
        </div>
        <div className="form-group">
          <textarea
            className="form-textarea"
            rows={4}
            value={profile.summary}
            onChange={(e) => updateField('summary', e.target.value)}
            placeholder="Write your LinkedIn About summary describing your domain focus, key skills, and practical projects..."
          />
        </div>
      </div>

      {/* Experience Section */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Experience ({profile.experiences.length})</h2>
            <p className="card-subtitle">
              Add internships, full-time roles, or relevant project work. 2+ entries meet full
              completeness; 3+ entries earn the experience bonus.
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addExperience}>
            <Plus size={15} />
            <span>Add Experience</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {profile.experiences.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              No experience entries added yet. Click &ldquo;Add Experience&rdquo; above.
            </p>
          )}
          {profile.experiences.map((exp, idx) => (
            <div
              key={exp.id}
              style={{
                padding: 16,
                borderRadius: 12,
                background: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.9rem' }}>Experience #{idx + 1}</strong>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeExperience(exp.id)}
                >
                  <Trash2 size={14} />
                  <span>Remove</span>
                </button>
              </div>
              <div className="grid grid-3">
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input
                    className="form-input"
                    value={exp.jobTitle}
                    onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)}
                    placeholder="e.g., Data Science Intern"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input
                    className="form-input"
                    value={exp.companyName}
                    onChange={(e) => updateExperience(exp.id, 'companyName', e.target.value)}
                    placeholder="e.g., Analytics Lab"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Years of Experience</label>
                  <input
                    className="form-input"
                    value={exp.yearsOfExperience}
                    onChange={(e) => updateExperience(exp.id, 'yearsOfExperience', e.target.value)}
                    placeholder="e.g., 1.5 or 0.5"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Experience Description</label>
                <textarea
                  className="form-textarea"
                  style={{ minHeight: 80 }}
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                  placeholder="Describe your responsibilities, technologies used, and measurable contributions..."
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Education ({profile.education.length})</h2>
            <p className="card-subtitle">Degrees, universities, and graduation years</p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addEducation}>
            <Plus size={15} />
            <span>Add Education</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {profile.education.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              No education entries added yet.
            </p>
          )}
          {profile.education.map((edu, idx) => (
            <div
              key={edu.id}
              style={{
                padding: 16,
                borderRadius: 12,
                background: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.9rem' }}>Education #{idx + 1}</strong>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeEducation(edu.id)}
                >
                  <Trash2 size={14} />
                  <span>Remove</span>
                </button>
              </div>
              <div className="grid grid-3">
                <div className="form-group">
                  <label className="form-label">Degree</label>
                  <input
                    className="form-input"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                    placeholder="e.g., Bachelor's Degree in Computer Science"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">College / University</label>
                  <input
                    className="form-input"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                    placeholder="e.g., National Institute of Technology"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Graduation Year</label>
                  <input
                    className="form-input"
                    value={edu.graduationYear}
                    onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)}
                    placeholder="e.g., 2026"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Technical Skills ({profile.technicalSkills.length})</h2>
              <p className="card-subtitle">Type a skill or click a quick suggestion below</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <input
              className="form-input"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTechSkill(techInput);
                }
              }}
              placeholder="Add technical skill (e.g., Python, PyTorch)..."
            />
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => addTechSkill(techInput)}
            >
              Add
            </button>
          </div>

          <div className="tag-list" style={{ marginBottom: 14 }}>
            {profile.technicalSkills.map((sk) => (
              <SkillTag
                key={sk}
                label={sk}
                variant="present"
                onRemove={() => removeTechSkill(sk)}
              />
            ))}
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            Quick add from database:
          </div>
          <div className="tag-list">
            {TECHNICAL_SKILLS_DB.filter(
              (db) => !profile.technicalSkills.some((s) => s.toLowerCase() === db.toLowerCase())
            )
              .slice(0, 10)
              .map((sk) => (
                <SkillTag key={sk} label={sk} variant="neutral" onAdd={() => addTechSkill(sk)} />
              ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Soft Skills ({profile.softSkills.length})</h2>
              <p className="card-subtitle">Interpersonal and leadership competencies</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <input
              className="form-input"
              value={softInput}
              onChange={(e) => setSoftInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSoftSkill(softInput);
                }
              }}
              placeholder="Add soft skill (e.g., Communication)..."
            />
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => addSoftSkill(softInput)}
            >
              Add
            </button>
          </div>

          <div className="tag-list" style={{ marginBottom: 14 }}>
            {profile.softSkills.map((sk) => (
              <SkillTag
                key={sk}
                label={sk}
                variant="present"
                onRemove={() => removeSoftSkill(sk)}
              />
            ))}
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            Quick add from database:
          </div>
          <div className="tag-list">
            {SOFT_SKILLS_DB.filter(
              (db) => !profile.softSkills.some((s) => s.toLowerCase() === db.toLowerCase())
            ).map((sk) => (
              <SkillTag key={sk} label={sk} variant="neutral" onAdd={() => addSoftSkill(sk)} />
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Certifications ({profile.certifications.length})</h2>
            <p className="card-subtitle">Verified coursework, badges, and professional credentials</p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addCertification}>
            <Plus size={15} />
            <span>Add Certification</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {profile.certifications.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              No certifications added yet.
            </p>
          )}
          {profile.certifications.map((cert) => (
            <div
              key={cert.id}
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-color)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr auto',
                gap: 12,
                alignItems: 'end',
              }}
            >
              <div className="form-group">
                <label className="form-label">Certification Name</label>
                <input
                  className="form-input"
                  value={cert.name}
                  onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                  placeholder="e.g., Python Programming"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Issuing Organization</label>
                <input
                  className="form-input"
                  value={cert.issuingOrganization}
                  onChange={(e) =>
                    updateCertification(cert.id, 'issuingOrganization', e.target.value)
                  }
                  placeholder="e.g., Coursera"
                />
              </div>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => removeCertification(cert.id)}
                style={{ height: 40 }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Submit Bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
          <CheckCircle2 size={17} />
          <span>Run NLP Analysis &amp; Save Report</span>
        </button>
      </div>
    </form>
  );
};
