import { LinkedInProfile } from '../types/profile';

export const TECHNICAL_SKILLS_DB: string[] = [
  'Python',
  'Java',
  'JavaScript',
  'C++',
  'SQL',
  'React',
  'Angular',
  'Vue',
  'Node.js',
  'Django',
  'Flask',
  'Spring',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'AWS',
  'Azure',
  'GCP',
  'Docker',
  'Kubernetes',
];

export const SOFT_SKILLS_DB: string[] = [
  'Leadership',
  'Communication',
  'Teamwork',
  'Problem Solving',
  'Critical Thinking',
  'Creativity',
  'Adaptability',
  'Time Management',
  'Collaboration',
];

export const SAMPLE_PROFILE: LinkedInProfile = {
  fullName: 'John Doe',
  headline: 'Data Science Student | Python | Machine Learning',
  email: 'john.doe@example.com',
  location: 'Bengaluru, India',
  linkedinUrl: 'https://linkedin.com/in/johndoe-demo',
  summary:
    'Motivated technology student interested in Data Science, Artificial Intelligence, Python programming and Machine Learning. Interested in developing practical projects and improving technical and analytical skills.',
  targetIndustry: 'data_science',
  targetRole: 'Data Science Intern',
  experienceLevel: 'student',
  experiences: [
    {
      id: 'exp-sample-1',
      jobTitle: 'Data Science Intern',
      companyName: 'Analytics Lab',
      description:
        'Performed exploratory data analysis in Python, cleaned structured datasets using SQL, and built baseline Machine Learning classification models.',
      yearsOfExperience: '0.5',
    },
    {
      id: 'exp-sample-2',
      jobTitle: 'Software Development Intern',
      companyName: 'TechBridge Solutions',
      description:
        'Contributed to backend Python and Java utilities, documented API modules, and collaborated with engineering mentors on sprint deliverables.',
      yearsOfExperience: '0.5',
    },
  ],
  education: [
    {
      id: 'edu-sample-1',
      degree: "Bachelor's Degree in Computer Science",
      institution: 'National Institute of Technology',
      graduationYear: '2026',
    },
  ],
  technicalSkills: ['Python', 'Java', 'SQL', 'Machine Learning', 'Data Analysis'],
  softSkills: ['Communication', 'Teamwork'],
  certifications: [
    {
      id: 'cert-sample-1',
      name: 'Python Programming',
      issuingOrganization: 'Coursera / University Partner',
    },
    {
      id: 'cert-sample-2',
      name: 'Introduction to Machine Learning',
      issuingOrganization: 'Data Alcott Academy',
    },
  ],
};

export const EMPTY_PROFILE: LinkedInProfile = {
  fullName: '',
  headline: '',
  email: '',
  location: '',
  linkedinUrl: '',
  summary: '',
  targetIndustry: 'ai_ml',
  targetRole: '',
  experienceLevel: 'entry',
  experiences: [],
  education: [],
  technicalSkills: [],
  softSkills: [],
  certifications: [],
};
