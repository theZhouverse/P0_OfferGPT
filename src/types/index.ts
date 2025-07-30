export interface User {
  name: string;
  avatar?: string;
  university: string;
  email?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  duration: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    university: string;
    email: string;
    phone: string;
    major: string;
  };
  projects: Project[];
  awards: string[];
}