
export interface Experience {
  company: string;
  role: string;
  period: string;
  descriptions: string[];
  type: 'Work' | 'Project' | 'Bootcamp';
  color: string;
}

export interface Education {
  institution: string;
  major: string;
  period: string;
  details: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
}
