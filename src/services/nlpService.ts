import { INDUSTRY_DATABASE } from '../data/industryKeywords';
import { SOFT_SKILLS_DB, TECHNICAL_SKILLS_DB } from '../data/skillDatabase';
import { KeywordFrequency, NlpAnalysisResult } from '../types/analysis';
import { LinkedInProfile } from '../types/profile';

/**
 * Common English stopwords excluded during token filtering.
 */
export const STOPWORDS = new Set<string>([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'doing', 'done', 'during', 'each',
  'for', 'from', 'further', 'had', 'has', 'have', 'having', 'he', 'her',
  'here', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'i', 'if',
  'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most',
  'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once',
  'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own',
  'same', 'she', 'should', 'so', 'some', 'such', 'than', 'that', 'the',
  'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very',
  'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who',
  'whom', 'why', 'will', 'with', 'you', 'your', 'yours', 'yourself',
  'yourselves', 'interested', 'motivated', 'seeking', 'looking', 'using',
  'worked', 'working', 'work', 'experience', 'projects', 'project', 'skills',
]);

const NORMALIZATION_MAP: Record<string, string> = {
  developing: 'develop',
  developed: 'develop',
  developer: 'develop',
  development: 'develop',
  modeling: 'model',
  models: 'model',
  modeled: 'model',
  analyzing: 'analyze',
  analyzed: 'analyze',
  analysis: 'analyze',
  analytical: 'analyze',
  analytics: 'analyze',
  learning: 'learn',
  learned: 'learn',
  programming: 'program',
  programmed: 'program',
  programs: 'program',
  engineering: 'engineer',
  engineered: 'engineer',
  engineers: 'engineer',
  building: 'build',
  built: 'build',
  builds: 'build',
  designing: 'design',
  designed: 'design',
  improving: 'improve',
  improved: 'improve',
  improvements: 'improve',
  managing: 'manage',
  managed: 'manage',
  management: 'manage',
  collaborating: 'collaborate',
  collaborated: 'collaborate',
  collaboration: 'collaborate',
  communicating: 'communicate',
  communication: 'communicate',
  visualizing: 'visualize',
  visualization: 'visualize',
  testing: 'test',
  tested: 'test',
  monitoring: 'monitor',
  logging: 'log',
  predicting: 'predict',
  predictive: 'predict',
  predictions: 'predict',
  statistical: 'statistics',
  statistics: 'statistics',
  databases: 'database',
  applications: 'application',
  solutions: 'solution',
  systems: 'system',
  technologies: 'technology',
  technical: 'technical',
};

/**
 * Normalizes a single word token to a canonical root form.
 */
export function normalizeWord(word: string): string {
  const lower = word.toLowerCase().trim();
  if (NORMALIZATION_MAP[lower]) {
    return NORMALIZATION_MAP[lower];
  }
  if (lower.length > 5 && lower.endsWith('ing')) {
    return lower.slice(0, -3);
  }
  if (lower.length > 4 && lower.endsWith('ies')) {
    return `${lower.slice(0, -3)}y`;
  }
  if (lower.length > 4 && lower.endsWith('s') && !lower.endsWith('ss')) {
    return lower.slice(0, -1);
  }
  return lower;
}

/**
 * Cleans text by lowercasing and removing unnecessary special characters
 * while preserving spaces and common alphanumeric characters.
 */
export function cleanText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[^a-z0-9+#.\-/\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits raw text into non-empty sentences.
 */
export function tokenizeSentences(text: string): string[] {
  if (!text.trim()) return [];
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Tokenizes cleaned text into individual word tokens.
 */
export function tokenizeWords(text: string): string[] {
  const cleaned = cleanText(text);
  if (!cleaned) return [];
  return cleaned
    .split(/\s+/)
    .map((token) => token.replace(/^[-./]+|[-./]+$/g, ''))
    .filter((token) => token.length > 1 || token === 'c' || token === 'r');
}

/**
 * Removes stopwords from a list of word tokens.
 */
export function removeStopwords(tokens: string[]): string[] {
  return tokens.filter((token) => !STOPWORDS.has(token) && token.length > 1);
}

/**
 * Checks whether a target phrase (e.g. "Machine Learning", "Node.js", "C++")
 * exists in the provided source text using boundary-aware matching.
 */
export function textContainsTerm(sourceText: string, term: string): boolean {
  const lowerSource = sourceText.toLowerCase();
  const lowerTerm = term.toLowerCase().trim();
  if (!lowerTerm) return false;

  const escaped = lowerTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i');
  return pattern.test(lowerSource);
}

/**
 * Combines all textual fields of a LinkedInProfile into a single string
 * for comprehensive NLP processing.
 */
export function buildProfileCorpus(profile: LinkedInProfile): string {
  const parts = [
    profile.headline,
    profile.targetRole,
    profile.summary,
    ...profile.experiences.map((exp) => `${exp.jobTitle} ${exp.companyName} ${exp.description}`),
    ...profile.education.map((edu) => `${edu.degree} ${edu.institution}`),
    ...profile.technicalSkills,
    ...profile.softSkills,
    ...profile.certifications.map((cert) => `${cert.name} ${cert.issuingOrganization}`),
  ];
  return parts.filter(Boolean).join('. ');
}

/**
 * Builds TF-IDF vector weights for a given document against a small reference corpus.
 */
export function buildTfIdfVector(
  targetTokens: string[],
  referenceDocs: string[][]
): Map<string, number> {
  const tf = new Map<string, number>();
  const totalTokens = Math.max(targetTokens.length, 1);

  for (const token of targetTokens) {
    tf.set(token, (tf.get(token) || 0) + 1);
  }

  const allDocs = [targetTokens, ...referenceDocs];
  const docCount = allDocs.length;
  const vector = new Map<string, number>();

  for (const [term, rawCount] of tf.entries()) {
    const docsWithTerm = allDocs.filter((doc) => doc.includes(term)).length;
    const idf = Math.log((docCount + 1) / (docsWithTerm + 1)) + 1;
    const tfNorm = rawCount / totalTokens;
    vector.set(term, Number((tfNorm * idf).toFixed(4)));
  }

  return vector;
}

/**
 * Computes Cosine Similarity (0 to 100%) between two text documents
 * using stopword-filtered normalized TF-IDF vectors.
 */
export function computeTfIdfCosineSimilarity(textA: string, textB: string): number {
  const tokensA = removeStopwords(tokenizeWords(textA)).map(normalizeWord);
  const tokensB = removeStopwords(tokenizeWords(textB)).map(normalizeWord);

  if (tokensA.length === 0 || tokensB.length === 0) return 0;

  const vecA = buildTfIdfVector(tokensA, [tokensB]);
  const vecB = buildTfIdfVector(tokensB, [tokensA]);

  const vocabulary = new Set<string>([...vecA.keys(), ...vecB.keys()]);
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const term of vocabulary) {
    const a = vecA.get(term) || 0;
    const b = vecB.get(term) || 0;
    dotProduct += a * b;
    normA += a * a;
    normB += b * b;
  }

  if (normA === 0 || normB === 0) return 0;
  const similarity = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  return Math.min(100, Math.max(0, Math.round(similarity * 100)));
}

/**
 * Performs the full NLP text analysis pipeline on a LinkedInProfile.
 */
export function analyzeProfileNlp(profile: LinkedInProfile): NlpAnalysisResult {
  const corpus = buildProfileCorpus(profile);
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];

  const sentences = tokenizeSentences(
    [profile.headline, profile.summary, ...profile.experiences.map((e) => e.description)]
      .filter(Boolean)
      .join('. ')
  );
  const rawWords = tokenizeWords(corpus);
  const filteredTokens = removeStopwords(rawWords);
  const normalizedTokens = filteredTokens.map(normalizeWord);
  const uniqueTokens = new Set(normalizedTokens);

  // Reference documents representing profile sections for TF-IDF-inspired weighting
  const sectionDocs = [
    removeStopwords(tokenizeWords(profile.headline)).map(normalizeWord),
    removeStopwords(tokenizeWords(profile.summary)).map(normalizeWord),
    removeStopwords(
      tokenizeWords(profile.experiences.map((e) => `${e.jobTitle} ${e.description}`).join(' '))
    ).map(normalizeWord),
    removeStopwords(
      tokenizeWords([...profile.technicalSkills, ...profile.softSkills].join(' '))
    ).map(normalizeWord),
  ].filter((doc) => doc.length > 0);

  const tfidfVector = buildTfIdfVector(normalizedTokens, sectionDocs);

  const industryKeywordsFound = industry.keywords.filter((kw) => textContainsTerm(corpus, kw));
  const industryKeywordsMissing = industry.keywords.filter((kw) => !textContainsTerm(corpus, kw));

  const technicalKeywordsFound = TECHNICAL_SKILLS_DB.filter(
    (skill) =>
      profile.technicalSkills.some((s) => s.toLowerCase() === skill.toLowerCase()) ||
      textContainsTerm(corpus, skill)
  );

  const softKeywordsFound = SOFT_SKILLS_DB.filter(
    (skill) =>
      profile.softSkills.some((s) => s.toLowerCase() === skill.toLowerCase()) ||
      textContainsTerm(corpus, skill)
  );

  // Count frequencies and categorize extracted tokens
  const freqMap = new Map<string, { display: string; count: number; norm: string }>();
  for (let i = 0; i < filteredTokens.length; i++) {
    const raw = filteredTokens[i];
    const norm = normalizedTokens[i];
    const existing = freqMap.get(norm);
    if (existing) {
      existing.count += 1;
    } else {
      freqMap.set(norm, { display: raw, count: 1, norm });
    }
  }

  const industryWordsLower = new Set(
    industry.keywords.flatMap((kw) => tokenizeWords(kw).map(normalizeWord))
  );
  const techWordsLower = new Set(
    TECHNICAL_SKILLS_DB.flatMap((sk) => tokenizeWords(sk).map(normalizeWord))
  );
  const softWordsLower = new Set(
    SOFT_SKILLS_DB.flatMap((sk) => tokenizeWords(sk).map(normalizeWord))
  );

  const topKeywords: KeywordFrequency[] = Array.from(freqMap.values())
    .map((item) => {
      let category: KeywordFrequency['category'] = 'general';
      if (industryWordsLower.has(item.norm)) category = 'industry';
      else if (techWordsLower.has(item.norm)) category = 'technical';
      else if (softWordsLower.has(item.norm)) category = 'soft';

      return {
        term: item.display,
        normalized: item.norm,
        count: item.count,
        tfidfScore: tfidfVector.get(item.norm) || 0,
        category,
      };
    })
    .sort((a, b) => b.count * 0.5 + b.tfidfScore * 10 - (a.count * 0.5 + a.tfidfScore * 10))
    .slice(0, 24);

  // Headline Quality Analysis
  const headlineText = profile.headline.trim();
  const headlineKeywords = industry.keywords.filter((kw) => textContainsTerm(headlineText, kw));
  const headlineSkills = TECHNICAL_SKILLS_DB.filter((sk) => textContainsTerm(headlineText, sk));
  const hasRoleOrFocus =
    headlineText.length >= 10 &&
    /engineer|developer|analyst|scientist|student|intern|architect|specialist|manager|consultant|lead/i.test(
      headlineText
    );
  const hasSkillsInHeadline = headlineSkills.length > 0 || headlineKeywords.length > 0;

  let headlineScore = 0;
  if (headlineText.length > 0) headlineScore += 25;
  if (headlineText.length >= 30 && headlineText.length <= 120) headlineScore += 25;
  else if (headlineText.length > 15) headlineScore += 15;
  if (hasRoleOrFocus) headlineScore += 25;
  if (hasSkillsInHeadline) headlineScore += 25;

  const headlineFeedback =
    headlineText.length === 0
      ? 'No headline provided. Add a clear role title and 2-3 core skills separated by pipes (|).'
      : headlineScore >= 80
        ? 'Strong headline combining your role focus with searchable technical/domain keywords.'
        : 'Good start—consider including both your target role and top industry keywords for better search clarity.';

  // Summary Quality Analysis
  const summaryText = profile.summary.trim();
  const summarySentences = tokenizeSentences(summaryText);
  const summaryKeywords = industry.keywords.filter((kw) => textContainsTerm(summaryText, kw));

  let summaryScore = 0;
  if (summaryText.length > 200) summaryScore += 40;
  else if (summaryText.length > 100) summaryScore += 25;
  else if (summaryText.length > 0) summaryScore += 10;

  if (summarySentences.length >= 3) summaryScore += 25;
  else if (summarySentences.length >= 2) summaryScore += 15;

  if (summaryKeywords.length >= 3) summaryScore += 35;
  else if (summaryKeywords.length >= 1) summaryScore += 20;

  const summaryFeedback =
    summaryText.length === 0
      ? 'Your About/Summary section is empty. Write 2-4 concise sentences covering your focus, skills, and goals.'
      : summaryScore >= 80
        ? 'Well-structured summary with strong length and relevant domain keywords.'
        : summaryText.length <= 100
          ? 'Your summary is quite brief. Expanding it past 200 characters with relevant skills will boost profile clarity.'
          : 'Solid summary length; weaving in additional target industry keywords can further strengthen relevance.';

  return {
    rawCharacterCount: corpus.length,
    wordCount: rawWords.length,
    sentenceCount: sentences.length,
    uniqueTokenCount: uniqueTokens.size,
    tokensAfterStopwords: filteredTokens.length,
    sentences,
    topKeywords,
    industryKeywordsFound,
    industryKeywordsMissing,
    technicalKeywordsFound,
    softKeywordsFound,
    headlineQuality: {
      length: headlineText.length,
      hasRoleOrFocus,
      hasSkills: hasSkillsInHeadline,
      keywordMatches: headlineKeywords.length + headlineSkills.length,
      score: Math.min(100, headlineScore),
      feedback: headlineFeedback,
    },
    summaryQuality: {
      length: summaryText.length,
      sentenceCount: summarySentences.length,
      keywordMatches: summaryKeywords.length,
      score: Math.min(100, summaryScore),
      feedback: summaryFeedback,
    },
  };
}

/**
 * Extracts readable text from an uploaded PDF file using pdfjs-dist.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  const workerModule = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    pageTexts.push(strings.join(' '));
  }

  return pageTexts.join('\n').trim();
}

/**
 * Heuristically parses extracted PDF resume text into structured profile fields
 * without inventing details.
 */
export function parseResumeTextToProfile(
  rawText: string,
  currentProfile: LinkedInProfile
): Partial<LinkedInProfile> {
  const lines = rawText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const urlMatch = rawText.match(/https?:\/\/(?:www\.)?linkedin\.com\/in\/[^\s,;)]+/i);

  const detectedTechSkills = TECHNICAL_SKILLS_DB.filter((skill) =>
    textContainsTerm(rawText, skill)
  );
  const detectedSoftSkills = SOFT_SKILLS_DB.filter((skill) => textContainsTerm(rawText, skill));

  const firstLineName =
    lines[0] && lines[0].length <= 60 && !lines[0].includes('@')
      ? lines[0]
      : currentProfile.fullName;

  const summarySnippet =
    rawText.length > 80 ? rawText.slice(0, 600).replace(/\s+/g, ' ').trim() : currentProfile.summary;

  return {
    fullName: currentProfile.fullName || firstLineName,
    email: emailMatch ? emailMatch[0] : currentProfile.email,
    linkedinUrl: urlMatch ? urlMatch[0] : currentProfile.linkedinUrl,
    summary: currentProfile.summary || summarySnippet,
    technicalSkills: Array.from(new Set([...currentProfile.technicalSkills, ...detectedTechSkills])),
    softSkills: Array.from(new Set([...currentProfile.softSkills, ...detectedSoftSkills])),
  };
}
