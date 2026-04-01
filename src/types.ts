export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: 'AI' | 'Web' | 'Data' | 'Automation';
  image: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}
