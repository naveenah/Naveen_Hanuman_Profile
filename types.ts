
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  tags: string[];
  techStack: string[];
  features: string[];
  architecture?: string;
  githubUrl?: string;
  type: 'professional' | 'hobby';
}

export interface WorkExperience {
  company: string;
  designation: string;
  location: string;
  period: string;
  highlights: string[];
  environment: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  id?: string;
  url?: string;
  image: string;
}
