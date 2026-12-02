import { IndustryId } from '../types/profile';

export interface IndustryDefinition {
  id: IndustryId;
  name: string;
  description: string;
  keywords: string[];
  coreTechnicalSkills: string[];
  recommendedSoftSkills: string[];
  defaultRoleTitle: string;
}

export const INDUSTRY_DATABASE: Record<IndustryId, IndustryDefinition> = {
  ai_ml: {
    id: 'ai_ml',
    name: 'AI & Machine Learning',
    description: 'Artificial Intelligence, Machine Learning engineering, NLP, and Deep Learning roles.',
    defaultRoleTitle: 'AI & Machine Learning Engineer',
    keywords: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Neural Networks',
      'NLP',
      'Computer Vision',
      'Generative AI',
    ],
    coreTechnicalSkills: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'SQL',
      'Docker',
      'AWS',
    ],
    recommendedSoftSkills: [
      'Problem Solving',
      'Critical Thinking',
      'Communication',
      'Collaboration',
    ],
  },
  data_science: {
    id: 'data_science',
    name: 'Data Science',
    description: 'Statistical modeling, analytics, predictive insights, and business intelligence.',
    defaultRoleTitle: 'Data Scientist',
    keywords: [
      'Data Analysis',
      'Predictive Modeling',
      'Statistics',
      'Data Visualization',
      'Big Data',
      'Business Intelligence',
    ],
    coreTechnicalSkills: [
      'Python',
      'SQL',
      'Scikit-learn',
      'TensorFlow',
      'AWS',
      'Azure',
    ],
    recommendedSoftSkills: [
      'Communication',
      'Critical Thinking',
      'Problem Solving',
      'Teamwork',
    ],
  },
  software_dev: {
    id: 'software_dev',
    name: 'Software Development',
    description: 'Full-stack, backend, and frontend application architecture and engineering.',
    defaultRoleTitle: 'Software Developer',
    keywords: [
      'Python',
      'Java',
      'JavaScript',
      'React',
      'Node.js',
      'SQL',
      'AWS',
      'Docker',
    ],
    coreTechnicalSkills: [
      'Python',
      'Java',
      'JavaScript',
      'React',
      'Node.js',
      'SQL',
      'AWS',
      'Docker',
    ],
    recommendedSoftSkills: [
      'Teamwork',
      'Problem Solving',
      'Communication',
      'Adaptability',
      'Time Management',
    ],
  },
  cybersecurity: {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    description: 'Network defense, vulnerability assessment, cryptography, and security governance.',
    defaultRoleTitle: 'Cybersecurity Analyst',
    keywords: [
      'Network Security',
      'Penetration Testing',
      'Cryptography',
      'Firewall',
      'Incident Response',
      'Compliance',
    ],
    coreTechnicalSkills: [
      'Python',
      'C++',
      'SQL',
      'AWS',
      'Azure',
      'Docker',
    ],
    recommendedSoftSkills: [
      'Critical Thinking',
      'Problem Solving',
      'Communication',
      'Adaptability',
    ],
  },
  cloud_computing: {
    id: 'cloud_computing',
    name: 'Cloud Computing',
    description: 'Cloud-native architecture, infrastructure automation, and distributed systems.',
    defaultRoleTitle: 'Cloud Solutions Engineer',
    keywords: [
      'AWS',
      'Azure',
      'GCP',
      'Kubernetes',
      'Docker',
      'Terraform',
      'Serverless',
    ],
    coreTechnicalSkills: [
      'AWS',
      'Azure',
      'GCP',
      'Kubernetes',
      'Docker',
      'Python',
      'Node.js',
    ],
    recommendedSoftSkills: [
      'Problem Solving',
      'Collaboration',
      'Communication',
      'Adaptability',
    ],
  },
  devops: {
    id: 'devops',
    name: 'DevOps',
    description: 'CI/CD automation, infrastructure as code, observability, and release reliability.',
    defaultRoleTitle: 'DevOps Engineer',
    keywords: [
      'CI/CD',
      'Jenkins',
      'Git',
      'Ansible',
      'Terraform',
      'Monitoring',
      'Logging',
    ],
    coreTechnicalSkills: [
      'Docker',
      'Kubernetes',
      'AWS',
      'Python',
      'Azure',
      'GCP',
    ],
    recommendedSoftSkills: [
      'Collaboration',
      'Problem Solving',
      'Communication',
      'Time Management',
    ],
  },
};

export const INDUSTRY_LIST: IndustryDefinition[] = Object.values(INDUSTRY_DATABASE);
