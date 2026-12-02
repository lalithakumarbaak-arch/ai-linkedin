import { INDUSTRY_DATABASE } from '../data/industryKeywords';
import { SOFT_SKILLS_DB, TECHNICAL_SKILLS_DB } from '../data/skillDatabase';
import { SkillAnalysisResult } from '../types/analysis';
import { LinkedInProfile } from '../types/profile';
import { buildProfileCorpus, textContainsTerm } from './nlpService';

/**
 * Analyzes user's explicit skill lists plus skills detected in profile text,
 * then identifies industry-relevant missing technical and soft skills.
 */
export function analyzeProfileSkills(profile: LinkedInProfile): SkillAnalysisResult {
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];
  const corpus = buildProfileCorpus(profile);

  // Merge user-entered skills with skills mentioned in headline, summary, and experience
  const presentTechnicalSet = new Set<string>();
  for (const userSkill of profile.technicalSkills) {
    const trimmed = userSkill.trim();
    if (trimmed) presentTechnicalSet.add(trimmed);
  }
  for (const dbSkill of TECHNICAL_SKILLS_DB) {
    if (textContainsTerm(corpus, dbSkill)) {
      const alreadyExists = Array.from(presentTechnicalSet).some(
        (s) => s.toLowerCase() === dbSkill.toLowerCase()
      );
      if (!alreadyExists) presentTechnicalSet.add(dbSkill);
    }
  }

  const presentSoftSet = new Set<string>();
  for (const userSkill of profile.softSkills) {
    const trimmed = userSkill.trim();
    if (trimmed) presentSoftSet.add(trimmed);
  }
  for (const dbSkill of SOFT_SKILLS_DB) {
    if (textContainsTerm(corpus, dbSkill)) {
      const alreadyExists = Array.from(presentSoftSet).some(
        (s) => s.toLowerCase() === dbSkill.toLowerCase()
      );
      if (!alreadyExists) presentSoftSet.add(dbSkill);
    }
  }

  const presentTechnicalSkills = Array.from(presentTechnicalSet);
  const presentSoftSkills = Array.from(presentSoftSet);
  const presentTechLower = new Set(presentTechnicalSkills.map((s) => s.toLowerCase()));
  const presentSoftLower = new Set(presentSoftSkills.map((s) => s.toLowerCase()));

  // Role-aware + Industry-relevant missing technical skills (never random)
  const roleText = `${profile.targetRole} ${profile.headline}`.toLowerCase();
  const roleSpecificExtras: string[] = [];
  if (/frontend|react|ui|web/.test(roleText)) {
    roleSpecificExtras.push('React', 'JavaScript', 'Vue', 'Angular');
  }
  if (/backend|api|server/.test(roleText)) {
    roleSpecificExtras.push('Node.js', 'Python', 'SQL', 'Docker', 'Django', 'Flask');
  }
  if (/machine learning|deep learning|ai|nlp/.test(roleText)) {
    roleSpecificExtras.push('Python', 'TensorFlow', 'PyTorch', 'Scikit-learn');
  }
  if (/data|analytics|scientist/.test(roleText)) {
    roleSpecificExtras.push('Python', 'SQL', 'Scikit-learn', 'AWS');
  }

  const candidateTechnical = Array.from(
    new Set([...industry.coreTechnicalSkills, ...roleSpecificExtras])
  );

  const missingTechnicalSkills = candidateTechnical.filter(
    (skill) => !presentTechLower.has(skill.toLowerCase())
  );

  const missingSoftSkills = industry.recommendedSoftSkills.filter(
    (skill) => !presentSoftLower.has(skill.toLowerCase())
  );

  const relevantIndustrySkills = Array.from(
    new Set([...industry.coreTechnicalSkills, ...industry.recommendedSoftSkills])
  );

  const allDetectedSkills = Array.from(new Set([...presentTechnicalSkills, ...presentSoftSkills]));
  const allDetectedLower = new Set(allDetectedSkills.map((s) => s.toLowerCase()));

  const matchedRelevantCount = relevantIndustrySkills.filter((skill) =>
    allDetectedLower.has(skill.toLowerCase())
  ).length;

  const skillMatchPercentage =
    relevantIndustrySkills.length > 0
      ? Math.round((matchedRelevantCount / relevantIndustrySkills.length) * 100)
      : 0;

  return {
    presentTechnicalSkills,
    presentSoftSkills,
    missingTechnicalSkills,
    missingSoftSkills,
    relevantIndustrySkills,
    allDetectedSkills,
    skillMatchPercentage,
  };
}
