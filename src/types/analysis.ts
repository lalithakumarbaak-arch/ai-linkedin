import { IndustryId, LinkedInProfile } from './profile';

export interface KeywordFrequency {
  term: string;
  normalized: string;
  count: number;
  tfidfScore: number;
  category: 'industry' | 'technical' | 'soft' | 'general';
}

export interface NlpAnalysisResult {
  rawCharacterCount: number;
  wordCount: number;
  sentenceCount: number;
  uniqueTokenCount: number;
  tokensAfterStopwords: number;
  sentences: string[];
  topKeywords: KeywordFrequency[];
  industryKeywordsFound: string[];
  industryKeywordsMissing: string[];
  technicalKeywordsFound: string[];
  softKeywordsFound: string[];
  headlineQuality: {
    length: number;
    hasRoleOrFocus: boolean;
    hasSkills: boolean;
    keywordMatches: number;
    score: number;
    feedback: string;
  };
  summaryQuality: {
    length: number;
    sentenceCount: number;
    keywordMatches: number;
    score: number;
    feedback: string;
  };
}

export interface SkillAnalysisResult {
  presentTechnicalSkills: string[];
  presentSoftSkills: string[];
  missingTechnicalSkills: string[];
  missingSoftSkills: string[];
  relevantIndustrySkills: string[];
  allDetectedSkills: string[];
  skillMatchPercentage: number;
}

export interface CompletenessCriterion {
  id: string;
  label: string;
  passed: boolean;
  points: number;
  maxPoints: number;
  detail: string;
}

export interface CompletenessScoreResult {
  percentage: number;
  passedCount: number;
  totalCriteria: number;
  criteria: CompletenessCriterion[];
}

export interface OverallScoreResult {
  initialScore: number;
  keywordBonus: number;
  skillsBonus: number;
  experienceBonus: number;
  finalScore: number;
  completenessPercentage: number;
  breakdown: {
    relevantKeywordCount: number;
    totalSkillCount: number;
    experienceCount: number;
  };
}

export interface VisibilityCategoryScore {
  name: string;
  score: number;
  maxScore: number;
  explanation: string;
}

export interface VisibilityScoreResult {
  totalScore: number;
  label: string;
  categories: VisibilityCategoryScore[];
}

export type RecommendationPriority = 'High' | 'Medium' | 'Low';

export interface RecommendationItem {
  id: string;
  section: 'Headline' | 'Summary' | 'Experience' | 'Skills' | 'Certifications' | 'General';
  priority: RecommendationPriority;
  title: string;
  description: string;
  whyItMatters: string;
}

export interface HeadlineSuggestion {
  id: string;
  style: string;
  text: string;
  charCount: number;
}

export interface SummaryOptimizationResult {
  originalSummary: string;
  improvedSummary: string;
  missingIndustryKeywords: string[];
  missingImportantSkills: string[];
  lengthStatus: 'Too Short' | 'Moderate' | 'Optimal';
  completenessNotes: string[];
  wordingSuggestions: string[];
}

export interface ProfileAnalysisReport {
  id: string;
  analyzedAt: string;
  profile: LinkedInProfile;
  targetIndustry: IndustryId;
  nlp: NlpAnalysisResult;
  skills: SkillAnalysisResult;
  completeness: CompletenessScoreResult;
  overallScore: OverallScoreResult;
  visibilityScore: VisibilityScoreResult;
  recommendations: RecommendationItem[];
  headlineSuggestions: HeadlineSuggestion[];
  summaryOptimization: SummaryOptimizationResult;
}

export interface CompetitorComparisonResult {
  cosineSimilarity: number;
  sharedKeywords: string[];
  userOnlyKeywords: string[];
  competitorOnlyKeywords: string[];
  sharedSkills: string[];
  userOnlySkills: string[];
  competitorOnlySkills: string[];
  userReport: ProfileAnalysisReport;
  competitorReport: ProfileAnalysisReport;
}
