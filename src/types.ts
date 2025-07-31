export interface User {
  name: string;
  avatar?: string;
  studentId?: string;
  university?: string;
  email?: string;
  phone?: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    university?: string;
    email: string;
    phone: string;
    major?: string;
    address?: string;
  };
  projects: Array<{
    id?: string;
    name: string;
    description: string;
    technologies: string[];
    duration?: string;
    startDate?: string;
    endDate?: string;
  }>;
  awards?: string[];
  education?: Array<{
    school: string;
    degree: string;
    major: string;
    startDate: string;
    endDate: string;
    gpa?: string;
  }>;
  experience?: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  skills?: string[];
}