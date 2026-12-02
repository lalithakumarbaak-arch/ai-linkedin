import { INDUSTRY_DATABASE } from '../data/industryKeywords';
import { LinkedInProfile } from '../types/profile';
import { buildProfileCorpus, textContainsTerm } from './nlpService';

export interface IndustryKeywordComparison {
  industryName: string;
  totalIndustryKeywords: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  matchPercentage: number;
}

/**
 * Compares all profile text and skills against the selected target industry's keyword database.
 */
export function compareWithIndustryKeywords(profile: LinkedInProfile): IndustryKeywordComparison {
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];
  const corpus = buildProfileCorpus(profile);

  const matchedKeywords = industry.keywords.filter((kw) => textContainsTerm(corpus, kw));
  const missingKeywords = industry.keywords.filter((kw) => !textContainsTerm(corpus, kw));
  const matchPercentage =
    industry.keywords.length > 0
      ? Math.round((matchedKeywords.length / industry.keywords.length) * 100)
      : 0;

  return {
    industryName: industry.name,
    totalIndustryKeywords: industry.keywords.length,
    matchedKeywords,
    missingKeywords,
    matchPercentage,
  };
}
