import { jsPDF } from 'jspdf';
import {
  CompetitorComparisonResult,
  ProfileAnalysisReport,
} from '../types/analysis';
import { LinkedInProfile } from '../types/profile';
import {
  analyzeProfileNlp,
  buildProfileCorpus,
  computeTfIdfCosineSimilarity,
} from './nlpService';
import {
  generateHeadlineSuggestions,
  generateRecommendations,
  optimizeSummary,
} from './recommendationService';
import {
  calculateCompletenessScore,
  calculateOverallScore,
  calculateVisibilityScore,
} from './scoringService';
import { analyzeProfileSkills } from './skillService';

/**
 * Orchestrates the complete end-to-end profile analysis pipeline.
 */
export function runFullProfileAnalysis(profile: LinkedInProfile): ProfileAnalysisReport {
  const nlp = analyzeProfileNlp(profile);
  const skills = analyzeProfileSkills(profile);
  const completeness = calculateCompletenessScore(profile, skills);
  const overallScore = calculateOverallScore(profile, completeness, nlp, skills);
  const visibilityScore = calculateVisibilityScore(profile, nlp, skills, completeness);
  const recommendations = generateRecommendations(profile, nlp, skills, completeness);
  const headlineSuggestions = generateHeadlineSuggestions(profile);
  const summaryOptimization = optimizeSummary(profile, nlp, skills);

  return {
    id: `rpt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    analyzedAt: new Date().toISOString(),
    profile: JSON.parse(JSON.stringify(profile)) as LinkedInProfile,
    targetIndustry: profile.targetIndustry,
    nlp,
    skills,
    completeness,
    overallScore,
    visibilityScore,
    recommendations,
    headlineSuggestions,
    summaryOptimization,
  };
}

/**
 * Compares the user's profile with a manually entered competitor/benchmark profile
 * using TF-IDF cosine similarity and structured skill/keyword set differences.
 */
export function compareProfiles(
  userProfile: LinkedInProfile,
  competitorProfile: LinkedInProfile
): CompetitorComparisonResult {
  const userReport = runFullProfileAnalysis(userProfile);
  const competitorReport = runFullProfileAnalysis({
    ...competitorProfile,
    targetIndustry: userProfile.targetIndustry,
  });

  const userCorpus = buildProfileCorpus(userProfile);
  const compCorpus = buildProfileCorpus(competitorProfile);
  const cosineSimilarity = computeTfIdfCosineSimilarity(userCorpus, compCorpus);

  const userKwSet = new Set(userReport.nlp.industryKeywordsFound);
  const compKwSet = new Set(competitorReport.nlp.industryKeywordsFound);

  const sharedKeywords = Array.from(userKwSet).filter((k) => compKwSet.has(k));
  const userOnlyKeywords = Array.from(userKwSet).filter((k) => !compKwSet.has(k));
  const competitorOnlyKeywords = Array.from(compKwSet).filter((k) => !userKwSet.has(k));

  const userSkills = userReport.skills.allDetectedSkills;
  const compSkills = competitorReport.skills.allDetectedSkills;
  const userSkillLower = new Set(userSkills.map((s) => s.toLowerCase()));
  const compSkillLower = new Set(compSkills.map((s) => s.toLowerCase()));

  const sharedSkills = userSkills.filter((s) => compSkillLower.has(s.toLowerCase()));
  const userOnlySkills = userSkills.filter((s) => !compSkillLower.has(s.toLowerCase()));
  const competitorOnlySkills = compSkills.filter((s) => !userSkillLower.has(s.toLowerCase()));

  return {
    cosineSimilarity,
    sharedKeywords,
    userOnlyKeywords,
    competitorOnlyKeywords,
    sharedSkills,
    userOnlySkills,
    competitorOnlySkills,
    userReport,
    competitorReport,
  };
}

/**
 * Triggers a JSON download of the given analysis report.
 */
export function exportReportAsJson(report: ProfileAnalysisReport): void {
  const blob = new Blob([JSON.stringify(report, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (report.profile.fullName || 'profile')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `linkedin-optimization-${safeName}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates and downloads a formatted multi-page PDF report using jsPDF.
 */
export function exportReportAsPdf(report: ProfileAnalysisReport): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 44;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - margin * 2;
  let y = 50;

  const checkPageBreak = (needed = 60) => {
    if (y + needed > doc.internal.pageSize.getHeight() - 45) {
      doc.addPage();
      y = 50;
    }
  };

  const addHeading = (text: string) => {
    checkPageBreak(40);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(37, 99, 235);
    doc.text(text, margin, y);
    y += 18;
  };

  const addBody = (text: string, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    checkPageBreak(lines.length * 14 + 6);
    doc.text(lines, margin, y);
    y += lines.length * 14 + 4;
  };

  // Header Banner
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 82, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('AI LinkedIn Profile Optimization Report', margin, 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    `Data Alcott Systems | Task AI-RP-009 | Generated ${new Date(report.analyzedAt).toLocaleString()}`,
    margin,
    58
  );

  y = 108;

  addHeading('1. Profile Overview');
  addBody(`Name: ${report.profile.fullName || 'Not specified'}`, true);
  addBody(`Headline: ${report.profile.headline || 'Not provided'}`);
  addBody(`Target Role: ${report.profile.targetRole || 'Not specified'} | Industry: ${report.targetIndustry}`);
  addBody(
    `Email: ${report.profile.email || 'N/A'} | Location: ${report.profile.location || 'N/A'}`
  );
  y += 6;

  addHeading('2. Score Breakdown');
  addBody(
    `Overall Profile Score: ${report.overallScore.finalScore}/100  |  Completeness: ${report.completeness.percentage}%  |  Estimated Visibility Score: ${report.visibilityScore.totalScore}/100`,
    true
  );
  addBody(
    `Formula Breakdown: Initial (${report.overallScore.initialScore}) + Keyword Bonus (${report.overallScore.keywordBonus}/20) + Skills Bonus (${report.overallScore.skillsBonus}/10) + Experience Bonus (${report.overallScore.experienceBonus}/5)`
  );
  addBody(
    `Note: Estimated Visibility Score is an analytical heuristic and not an official LinkedIn ranking.`
  );
  y += 6;

  addHeading('3. Skills & Keywords');
  addBody(
    `Technical Skills (${report.skills.presentTechnicalSkills.length}): ${report.skills.presentTechnicalSkills.join(', ') || 'None detected'}`
  );
  addBody(
    `Soft Skills (${report.skills.presentSoftSkills.length}): ${report.skills.presentSoftSkills.join(', ') || 'None detected'}`
  );
  addBody(
    `Suggested Missing Technical Skills: ${report.skills.missingTechnicalSkills.join(', ') || 'None'}`
  );
  addBody(
    `Matched Industry Keywords: ${report.nlp.industryKeywordsFound.join(', ') || 'None'}`
  );
  addBody(
    `Missing Industry Keywords: ${report.nlp.industryKeywordsMissing.join(', ') || 'None'}`
  );
  y += 6;

  addHeading('4. Top Optimization Recommendations');
  report.recommendations.slice(0, 7).forEach((rec, idx) => {
    addBody(`${idx + 1}. [${rec.priority} Priority - ${rec.section}] ${rec.title}`, true);
    addBody(`Action: ${rec.description}`);
    addBody(`Why it matters: ${rec.whyItMatters}`);
  });
  y += 6;

  addHeading('5. Suggested Headlines');
  report.headlineSuggestions.forEach((hl, idx) => {
    addBody(`${idx + 1}. (${hl.style}) ${hl.text}`);
  });
  y += 6;

  addHeading('6. Summary Optimization');
  addBody('Original Summary:', true);
  addBody(report.summaryOptimization.originalSummary || 'No original summary provided.');
  addBody('Improved Summary (based strictly on your profile data):', true);
  addBody(report.summaryOptimization.improvedSummary);

  const safeName = (report.profile.fullName || 'profile')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  doc.save(`linkedin-report-${safeName}.pdf`);
}
