import { INDUSTRY_DATABASE } from '../data/industryKeywords';
import {
  CompletenessScoreResult,
  HeadlineSuggestion,
  NlpAnalysisResult,
  RecommendationItem,
  SkillAnalysisResult,
  SummaryOptimizationResult,
} from '../types/analysis';
import { ExperienceLevel, LinkedInProfile } from '../types/profile';

const LEVEL_LABEL: Record<ExperienceLevel, string> = {
  student: 'Student & Aspiring',
  entry: 'Entry-Level',
  mid: 'Experienced',
  senior: 'Senior',
};

/**
 * Rule-based recommendation engine generating prioritized actionable suggestions.
 */
export function generateRecommendations(
  profile: LinkedInProfile,
  nlp: NlpAnalysisResult,
  skills: SkillAnalysisResult,
  completeness: CompletenessScoreResult
): RecommendationItem[] {
  const recommendations: RecommendationItem[] = [];
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];

  // Headline recommendations
  if (!profile.headline.trim()) {
    recommendations.push({
      id: 'rec-headline-missing',
      section: 'Headline',
      priority: 'High',
      title: 'Add a professional headline',
      description: `Include your target role (e.g., ${profile.targetRole || industry.defaultRoleTitle}) and 2-3 core skills.`,
      whyItMatters:
        'Your headline appears next to your name in every search result and recruiter preview, strongly influencing click-through and keyword relevance.',
    });
  } else {
    if (!nlp.headlineQuality.hasSkills) {
      recommendations.push({
        id: 'rec-headline-skills',
        section: 'Headline',
        priority: 'Medium',
        title: 'Include relevant technical skills in your headline',
        description: `Consider adding top strengths like ${skills.presentTechnicalSkills.slice(0, 3).join(', ') || industry.coreTechnicalSkills.slice(0, 2).join(', ')} separated by "|".`,
        whyItMatters:
          'Recruiters frequently scan headlines for core technical stacks before opening a full profile.',
      });
    }
    if (!nlp.headlineQuality.hasRoleOrFocus) {
      recommendations.push({
        id: 'rec-headline-role',
        section: 'Headline',
        priority: 'Medium',
        title: 'Clarify your target professional role in the headline',
        description: `Explicitly mention your role or focus area (e.g., ${profile.targetRole || industry.defaultRoleTitle}).`,
        whyItMatters:
          'A clear role title immediately positions your profile for hiring managers filtering by job function.',
      });
    }
  }

  // Summary recommendations
  const summaryLen = profile.summary.trim().length;
  if (summaryLen === 0) {
    recommendations.push({
      id: 'rec-summary-empty',
      section: 'Summary',
      priority: 'High',
      title: 'Write a detailed professional summary',
      description:
        'Craft a 200+ character About section covering your domain focus, technical skills, and career direction.',
      whyItMatters:
        'Profiles with structured summaries give recruiters immediate context and significantly increase keyword coverage.',
    });
  } else if (summaryLen <= 200) {
    recommendations.push({
      id: 'rec-summary-expand',
      section: 'Summary',
      priority: summaryLen <= 100 ? 'High' : 'Medium',
      title: 'Expand your professional summary beyond 200 characters',
      description: `Currently ${summaryLen} characters. Highlight your core strengths, projects, and ${industry.name} focus.`,
      whyItMatters:
        'A fuller summary satisfies completeness benchmarks and lets you naturally weave in high-value domain terminology.',
    });
  }

  if (nlp.industryKeywordsMissing.length > 0) {
    recommendations.push({
      id: 'rec-summary-keywords',
      section: 'Summary',
      priority: nlp.industryKeywordsFound.length < 2 ? 'High' : 'Medium',
      title: `Incorporate missing ${industry.name} keywords`,
      description: `Where accurate to your background, reference terms such as: ${nlp.industryKeywordsMissing.slice(0, 4).join(', ')}.`,
      whyItMatters:
        'Aligning your wording with standard industry keywords improves discoverability in recruiter search queries.',
    });
  }

  // Experience recommendations
  if (profile.experiences.length === 0) {
    recommendations.push({
      id: 'rec-exp-missing',
      section: 'Experience',
      priority: 'High',
      title: 'Add relevant work, internship, or project experience',
      description:
        'Include internships, part-time roles, research assistantships, or major academic/capstone roles.',
      whyItMatters:
        'Experience entries carry significant weight in profile completeness and show practical application of your skills.',
    });
  } else {
    const missingDesc = profile.experiences.filter((e) => e.description.trim().length < 40);
    if (missingDesc.length > 0) {
      recommendations.push({
        id: 'rec-exp-descriptions',
        section: 'Experience',
        priority: 'High',
        title: 'Add detailed experience descriptions',
        description:
          'Describe your specific project contributions, tools used, and measurable outcomes (when accurate) for each role.',
        whyItMatters:
          'Action-oriented descriptions demonstrate hands-on impact rather than just listing job titles.',
      });
    }
    if (profile.experiences.length < 2) {
      recommendations.push({
        id: 'rec-exp-second',
        section: 'Experience',
        priority: 'Medium',
        title: 'Add a second experience entry if applicable',
        description:
          'Include a second internship, volunteer tech role, or lab experience to meet the two-experience benchmark.',
        whyItMatters:
          'Multiple experience entries build credibility and satisfy two completeness criteria.',
      });
    }
  }

  // Skills recommendations
  if (skills.missingTechnicalSkills.length > 0) {
    recommendations.push({
      id: 'rec-skills-tech',
      section: 'Skills',
      priority: skills.presentTechnicalSkills.length < 3 ? 'High' : 'Medium',
      title: 'Improve industry-specific technical skill coverage',
      description: `Suggested ${industry.name} skills to learn or add if you know them: ${skills.missingTechnicalSkills.slice(0, 5).join(', ')}.`,
      whyItMatters:
        'Skill tags power structured skill matching. Having 5+ verified skills earns full completeness credit, and 10+ earns the maximum skills bonus.',
    });
  }

  if (skills.missingSoftSkills.length > 0) {
    recommendations.push({
      id: 'rec-skills-soft',
      section: 'Skills',
      priority: 'Low',
      title: 'Balance technical skills with key soft skills',
      description: `Consider highlighting strengths like ${skills.missingSoftSkills.slice(0, 3).join(', ')} if demonstrated in your work.`,
      whyItMatters:
        'Employers evaluate collaboration and communication alongside technical proficiency.',
    });
  }

  // Certifications recommendations
  if (profile.certifications.length === 0) {
    recommendations.push({
      id: 'rec-certs',
      section: 'Certifications',
      priority: 'Low',
      title: 'Include relevant certifications if available',
      description:
        'List verified coursework, MOOCs, or vendor certifications relevant to your target domain.',
      whyItMatters:
        'Certifications validate foundational knowledge—especially helpful for students and early-career candidates.',
    });
  }

  if (completeness.percentage === 100 && recommendations.length === 0) {
    recommendations.push({
      id: 'rec-general-strong',
      section: 'General',
      priority: 'Low',
      title: 'Keep your profile refreshed with recent milestones',
      description:
        'Your core profile benchmarks are complete. Periodically update descriptions with newly completed projects.',
      whyItMatters:
        'Consistent updates keep your profile aligned with evolving industry terminology.',
    });
  }

  const priorityOrder: Record<RecommendationItem['priority'], number> = {
    High: 0,
    Medium: 1,
    Low: 2,
  };

  return recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

/**
 * Generates at least 3 tailored LinkedIn headline suggestions strictly from
 * user-provided role, skills, target industry, and experience level (never inventing experience).
 */
export function generateHeadlineSuggestions(profile: LinkedInProfile): HeadlineSuggestion[] {
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];
  const role =
    profile.targetRole.trim() ||
    profile.experiences[0]?.jobTitle.trim() ||
    industry.defaultRoleTitle;

  const techSkills = profile.technicalSkills.filter(Boolean);
  const topThreeSkills = techSkills.slice(0, 3);
  const topTwoSkills = techSkills.slice(0, 2);
  const levelLabel = LEVEL_LABEL[profile.experienceLevel];

  const skillPipe =
    topThreeSkills.length > 0 ? topThreeSkills.join(' | ') : industry.name;
  const skillComma =
    topTwoSkills.length > 0 ? topTwoSkills.join(' & ') : industry.name;

  const s1 = `${role} | ${skillPipe}`;
  const s2 =
    profile.experienceLevel === 'student'
      ? `Aspiring ${role} | ${industry.name} | Skilled in ${skillComma}`
      : `${levelLabel} ${role} | ${industry.name} Focus | ${skillComma}`;
  const s3 = `${role} | Building Solutions with ${skillComma} | ${industry.name}`;
  const s4 =
    profile.education[0]?.degree.trim()
      ? `${role} | ${profile.education[0].degree.trim()} | ${topTwoSkills.join(' | ') || industry.name}`
      : `${industry.name} — ${role} | ${skillPipe}`;

  const rawList = [
    { id: 'hl-1', style: 'Clean Keyword Pipe (Recommended)', text: s1 },
    { id: 'hl-2', style: 'Role & Experience Level Focus', text: s2 },
    { id: 'hl-3', style: 'Value & Domain Alignment', text: s3 },
    { id: 'hl-4', style: 'Academic / Credential Highlight', text: s4 },
  ];

  return rawList.map((item) => ({
    ...item,
    text: item.text.slice(0, 220),
    charCount: Math.min(220, item.text.length),
  }));
}

/**
 * Analyzes the user's summary and produces an improved summary strictly using
 * facts present in the user's LinkedInProfile (never inventing degrees, certifications, or jobs).
 */
export function optimizeSummary(
  profile: LinkedInProfile,
  nlp: NlpAnalysisResult,
  skills: SkillAnalysisResult
): SummaryOptimizationResult {
  const original = profile.summary.trim();
  const industry = INDUSTRY_DATABASE[profile.targetIndustry];

  const lengthStatus: SummaryOptimizationResult['lengthStatus'] =
    original.length < 100 ? 'Too Short' : original.length <= 200 ? 'Moderate' : 'Optimal';

  const completenessNotes: string[] = [];
  if (original.length === 0) {
    completenessNotes.push('No original summary was provided; drafted a structured baseline from your profile fields.');
  } else {
    if (original.length <= 100) {
      completenessNotes.push('Under 100 characters — below the basic summary length benchmark.');
    } else if (original.length <= 200) {
      completenessNotes.push('Between 101–200 characters — passes basic check, can be expanded past 200 for full credit.');
    } else {
      completenessNotes.push('Over 200 characters — meets both summary completeness length benchmarks.');
    }
  }

  if (nlp.industryKeywordsFound.length === 0) {
    completenessNotes.push(`No ${industry.name} keywords detected in your profile corpus yet.`);
  } else {
    completenessNotes.push(
      `Includes ${nlp.industryKeywordsFound.length} ${industry.name} keyword(s): ${nlp.industryKeywordsFound.join(', ')}.`
    );
  }

  const wordingSuggestions: string[] = [];
  if (/interested in/i.test(original)) {
    wordingSuggestions.push(
      'Replace repeated passive phrasing like "interested in" with active terms such as "focused on" or "building hands-on experience in".'
    );
  }
  if (original.length > 0 && nlp.summaryQuality.sentenceCount < 2) {
    wordingSuggestions.push('Break long single-sentence blocks into 2–4 crisp sentences for better readability.');
  }
  if (skills.presentTechnicalSkills.length > 0) {
    wordingSuggestions.push(
      'Explicitly group your verified technical stack in a dedicated sentence so recruiters can scan it quickly.'
    );
  }
  if (wordingSuggestions.length === 0) {
    wordingSuggestions.push('Maintain active voice and ensure your target role and domain appear in the opening sentence.');
  }

  // Construct factual improved summary strictly from user's profile data
  const role =
    profile.targetRole.trim() ||
    profile.experiences[0]?.jobTitle.trim() ||
    industry.defaultRoleTitle;

  const levelPrefix =
    profile.experienceLevel === 'student'
      ? 'Driven student and aspiring'
      : profile.experienceLevel === 'entry'
        ? 'Focused entry-level'
        : profile.experienceLevel === 'mid'
          ? 'Results-focused'
          : 'Seasoned';

  const parts: string[] = [];

  // Opening sentence grounded in role, education, and industry
  const edu = profile.education[0];
  if (edu?.degree.trim()) {
    const instPart = edu.institution.trim() ? ` at ${edu.institution.trim()}` : '';
    parts.push(
      `${levelPrefix} ${role} pursuing or holding ${edu.degree.trim()}${instPart}, with a strong focus on ${industry.name}.`
    );
  } else {
    parts.push(`${levelPrefix} ${role} focused on ${industry.name}.`);
  }

  // Experience sentence grounded strictly in entered experience entries
  const validExp = profile.experiences.filter((e) => e.jobTitle.trim());
  if (validExp.length > 0) {
    const expTitles = validExp
      .slice(0, 2)
      .map((e) => (e.companyName.trim() ? `${e.jobTitle.trim()} at ${e.companyName.trim()}` : e.jobTitle.trim()));
    parts.push(`Brings practical background from roles including ${expTitles.join(' and ')}.`);
  }

  // Skills sentence grounded strictly in user's listed/detected skills
  if (skills.presentTechnicalSkills.length > 0 || skills.presentSoftSkills.length > 0) {
    const techList = skills.presentTechnicalSkills.slice(0, 6).join(', ');
    const softList = skills.presentSoftSkills.slice(0, 4).join(', ');
    if (techList && softList) {
      parts.push(`Core capabilities span technical tools (${techList}) alongside ${softList.toLowerCase()}.`);
    } else if (techList) {
      parts.push(`Core technical proficiencies include ${techList}.`);
    } else if (softList) {
      parts.push(`Key strengths include ${softList.toLowerCase()}.`);
    }
  }

  // Certifications sentence grounded strictly in entered certifications
  const validCerts = profile.certifications.filter((c) => c.name.trim());
  if (validCerts.length > 0) {
    parts.push(
      `Completed relevant training and certifications including ${validCerts
        .slice(0, 3)
        .map((c) => c.name.trim())
        .join(', ')}.`
    );
  }

  // Closing goal sentence derived from original intent without fabrication
  parts.push(
    `Committed to applying analytical thinking and continuous learning to contribute to impactful ${industry.name} initiatives.`
  );

  return {
    originalSummary: original,
    improvedSummary: parts.join(' '),
    missingIndustryKeywords: nlp.industryKeywordsMissing,
    missingImportantSkills: skills.missingTechnicalSkills.slice(0, 6),
    lengthStatus,
    completenessNotes,
    wordingSuggestions,
  };
}
