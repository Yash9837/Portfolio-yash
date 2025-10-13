export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  links: {
    live?: string;
    github?: string;
    appStore?: string;
  };
  image?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  location?: string;
  description: string[];
  technologies: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'award' | 'competition' | 'leadership' | 'certification';
  position?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    duration: string;
    cgpa: string;
    location: string;
  };
}
