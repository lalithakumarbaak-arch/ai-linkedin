import {
  CompletenessCriterion,
  CompletenessScoreResult,
  NlpAnalysisResult,
  OverallScoreResult,
  SkillAnalysisResult,
  VisibilityCategoryScore,
  VisibilityScoreResult,
} from '../types/analysis';
import { LinkedInProfile } from '../types/profile';

/**
 * Evaluates the 8 profile completeness criteria and computes a percentage (0-100).
 */
export function calculateCompletenessScore(
  profile: LinkedInProfile,
  skills: SkillAnalysisResult
): CompletenessScoreResult {
  const summaryLen = profile.summary.trim().length;
  const expCount = profile.experiences.filter(
    (exp) => exp.jobTitle.trim() || exp.companyName.trim() || exp.description.trim()
  ).length;
  const eduCount = profile.education.filter(
    (edu) => edu.degree.trim() || edu.institution.trim()
  ).length;
  const certCount = profile.certifications.filter((cert) => cert.name.trim()).length;
  const skillCount = skills.allDetectedSkills.length;

  const criteria: CompletenessCriterion[] = [
    {
      id: 'headline',
      label: 'Professional headline exists',
      passed: profile.headline.trim().length > 0,
      points: profile.headline.trim().length > 0 ? 1 : 0,
      maxPoints: 1,
      detail:
        profile.headline.trim().length > 0
          ? `Present (${profile.headline.trim().length} characters)`
          : 'Missing headline',
    },
    {
      id: 'summary_100',
      label: 'Summary contains more than 100 characters',
      passed: summaryLen > 100,
      points: summaryLen > 100 ? 1 : 0,
      maxPoints: 1,
      detail: `${summaryLen} / >100 characters`,
    },
    {
      id: 'exp_1',
      label: 'At least one experience entry exists',
      passed: expCount >= 1,
      points: expCount >= 1 ? 1 : 0,
      maxPoints: 1,
      detail: `${expCount} experience ${expCount === 1 ? 'entry' : 'entries'}`,
    },
    {
      id: 'exp_2',
      label: 'At least two experience entries exist',
      passed: expCount >= 2,
      points: expCount >= 2 ? 1 : 0,
      maxPoints: 1,
      detail: `${expCount} / 2 entries`,
    },
    {
      id: 'education',
      label: 'Education information exists',
      passed: eduCount >= 1,
      points: eduCount >= 1 ? 1 : 0,
      maxPoints: 1,
      detail: eduCount >= 1 ? `${eduCount} education record(s)` : 'No education added',
    },
    {
      id: 'skills_3_5',
      label: 'At least 3 skills exist (full credit for 5+)',
      passed: skillCount >= 5,
      points: skillCount >= 5 ? 1 : skillCount >= 3 ? 0.5 : 0,
      maxPoints: 1,
      detail:
        skillCount >= 5
          ? `${skillCount} skills (full credit)`
          : skillCount >= 3
            ? `${skillCount} skills (partial credit; add ${5 - skillCount} more for full credit)`
            : `${skillCount} / 3 minimum skills`,
    },
    {
      id: 'certification',
      label: 'At least one certification exists',
      passed: certCount >= 1,
      points: certCount >= 1 ? 1 : 0,
      maxPoints: 1,
      detail: certCount >= 1 ? `${certCount} certification(s)` : 'No certifications added',
    },
    {
      id: 'summary_200',
      label: 'Summary contains more than 200 characters',
      passed: summaryLen > 200,
      points: summaryLen > 200 ? 1 : 0,
      maxPoints: 1,
      detail: `${summaryLen} / >200 characters`,
    },
  ];

  const earnedPoints = criteria.reduce((sum, c) => sum + c.points, 0);
  const totalPoints = criteria.reduce((sum, c) => sum + c.maxPoints, 0);
  const percentage = Math.round((earnedPoints / totalPoints) * 100);
  const passedCount = criteria.filter((c) => c.passed).length;

  return {
    percentage,
    passedCount,
    totalCriteria: criteria.length,
    criteria,
  };
}

/**
 * Calculates the Overall Profile Score using the specified formula:
 * Initial Score = Completeness Score * 0.6
 * Keyword Bonus = 2 pts per relevant keyword (max 20)
 * Skills Bonus = 10+ skills -> 10 pts, 5+ skills -> 5 pts
 * Experience Bonus = 3+ experience entries -> 5 pts
 * Final Score = min(100, Initial + Bonuses)
 */
export function calculateOverallScore(
  profile: LinkedInProfile,
  completeness: CompletenessScoreResult,
  nlp: NlpAnalysisResult,
  skills: SkillAnalysisResult
): OverallScoreResult {
  const initialScore = Number((completeness.percentage * 0.6).toFixed(1));

  // Combine unique relevant industry & technical keywords matched
  const relevantKeywordSet = new Set<string>([
    ...nlp.industryKeywordsFound.map((k) => k.toLowerCase()),
    ...nlp.technicalKeywordsFound.map((k) => k.toLowerCase()),
  ]);
  const relevantKeywordCount = relevantKeywordSet.size;
  const keywordBonus = Math.min(20, relevantKeywordCount * 2);

  const totalSkillCount = skills.allDetectedSkills.length;
  let skillsBonus = 0;
  if (totalSkillCount >= 10) skillsBonus = 10;
  else if (totalSkillCount >= 5) skillsBonus = 5;

  const experienceCount = profile.experiences.filter(
    (e) => e.jobTitle.trim() || e.companyName.trim()
  ).length;
  const experienceBonus = experienceCount >= 3 ? 5 : 0;

  const rawTotal = initialScore + keywordBonus + skillsBonus + experienceBonus;
  const finalScore = Math.min(100, Math.round(rawTotal));

  return {
    initialScore,
    keywordBonus,
    skillsBonus,
    experienceBonus,
    finalScore,
    completenessPercentage: completeness.percentage,
    breakdown: {
      relevantKeywordCount,
      totalSkillCount,
      experienceCount,
    },
  };
}

/**
 * Calculates an Estimated Profile Visibility Score (out of 100)
 * across 6 weighted dimensions. Clearly labeled as an estimation.
 */
export function calculateVisibilityScore(
  profile: LinkedInProfile,
  nlp: NlpAnalysisResult,
  skills: SkillAnalysisResult,
  completeness: CompletenessScoreResult
): VisibilityScoreResult {
  // 1. Headline quality (max 18)
  const headlinePoints = Math.round((nlp.headlineQuality.score / 100) * 18);

  // 2. Industry keyword coverage (max 20)
  const totalInd =
    nlp.industryKeywordsFound.length + nlp.industryKeywordsMissing.length || 1;
  const indCoverageRatio = nlp.industryKeywordsFound.length / totalInd;
  const keywordPoints = Math.round(indCoverageRatio * 20);

  // 3. Relevant skills (max 18)
  const skillPoints = Math.round((skills.skillMatchPercentage / 100) * 18);

  // 4. Summary quality (max 16)
  const summaryPoints = Math.round((nlp.summaryQuality.score / 100) * 16);

  // 5. Experience descriptions (max 14)
  const validExp = profile.experiences.filter((e) => e.jobTitle.trim().length > 0);
  const describedExp = validExp.filter((e) => e.description.trim().length >= 40);
  let expPoints = 0;
  if (validExp.length >= 2 && describedExp.length >= 2) expPoints = 14;
  else if (validExp.length >= 1 && describedExp.length >= 1) expPoints = 10;
  else if (validExp.length >= 1) expPoints = 5;

  // 6. Profile completeness (max 14)
  const completenessPoints = Math.round((completeness.percentage / 100) * 14);

  const categories: VisibilityCategoryScore[] = [
    {
      name: 'Headline Quality',
      score: headlinePoints,
      maxScore: 18,
      explanation: nlp.headlineQuality.feedback,
    },
    {
      name: 'Industry Keyword Coverage',
      score: keywordPoints,
      maxScore: 20,
      explanation: `Matched ${nlp.industryKeywordsFound.length} of ${totalInd} target industry keywords.`,
    },
    {
      name: 'Relevant Skills Alignment',
      score: skillPoints,
      maxScore: 18,
      explanation: `${skills.skillMatchPercentage}% alignment with core industry skills.`,
    },
    {
      name: 'Summary Quality',
      score: summaryPoints,
      maxScore: 16,
      explanation: nlp.summaryQuality.feedback,
    },
    {
      name: 'Experience Descriptions',
      score: expPoints,
      maxScore: 14,
      explanation: `${describedExp.length} of ${validExp.length} experience entries have detailed descriptions.`,
    },
    {
      name: 'Profile Completeness',
      score: completenessPoints,
      maxScore: 14,
      explanation: `${completeness.percentage}% across the 8 completeness benchmarks.`,
    },
  ];

  const totalScore = Math.min(
    100,
    categories.reduce((acc, item) => acc + item.score, 0)
  );

  let label = 'Needs Optimization';
  if (totalScore >= 80) label = 'High Estimated Visibility';
  else if (totalScore >= 60) label = 'Moderate Estimated Visibility';
  else if (totalScore >= 40) label = 'Developing Visibility';

  return {
    totalScore,
    label,
    categories,
  };
}
