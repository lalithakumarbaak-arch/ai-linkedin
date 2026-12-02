export type IndustryId =
  | 'ai_ml'
  | 'data_science'
  | 'software_dev'
  | 'cybersecurity'
  | 'cloud_computing'
  | 'devops';

export type ExperienceLevel = 'student' | 'entry' | 'mid' | 'senior';

export interface ExperienceEntry {
  id: string;
  jobTitle: string;
  companyName: string;
  description: string;
  yearsOfExperience: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuingOrganization: string;
}

export interface LinkedInProfile {
  fullName: string;
  headline: string;
  email: string;
  location: string;
  linkedinUrl: string;
  summary: string;
  targetIndustry: IndustryId;
  targetRole: string;
  experienceLevel: ExperienceLevel;
  experiences: ExperienceEntry[];
  education: EducationEntry[];
  technicalSkills: string[];
  softSkills: string[];
  certifications: CertificationEntry[];
}

export interface AppSettings {
  theme: 'light' | 'dark';
  defaultIndustry: IndustryId;
  autoSaveHistory: boolean;
  showDetailedNlpMetrics: boolean;
}
