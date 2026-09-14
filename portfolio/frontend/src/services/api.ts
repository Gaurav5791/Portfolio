// frontend/src/services/api.ts

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

const getProjectImageUrl = (image?: string | null) => {
  if (!image) return '';
  if (/^https?:\/\//i.test(image)) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? '' : '/'}${image}`;
};

// Add to .env.local
// VITE_API_URL=http://localhost:8000/api

export interface IProfile {
  id: number;
  name: string;
  title: string;
  bio: string;
  avatar?: string;
  email: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface ISkill {
  id: number;
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
}

export interface IProject {
  id: number;
  title: string;
  description: string;
  long_description?: string;
  image: string;
  tech_stack: string;
  tech_list: string[];
  repository_url?: string;
  live_url?: string;
  featured: boolean;
}

export interface IEducation {
  id: number;
  degree: string;
  institution: string;
  field_of_study: string;
  start_date: string;
  end_date?: string;
  gpa?: number;
  description?: string;
}

export interface IExperience {
  id: number;
  company: string;
  position: string;
  description: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
}

export interface IService {
  id: number;
  name: string;
  description: string;
  icon?: string;
}

// API Functions
export const portfolioAPI = {
  // Profile
  getProfile: async (): Promise<IProfile> => {
    const res = await fetch(`${API_URL}/profile/me/`);
    if (!res.ok) throw new Error('Failed to fetch profile');
    return res.json();
  },

  // Skills
  getSkills: async (): Promise<ISkill[]> => {
    const res = await fetch(`${API_URL}/skills/`);
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  },

  // Education
  getEducation: async (): Promise<IEducation[]> => {
    const res = await fetch(`${API_URL}/education/`);
    if (!res.ok) throw new Error('Failed to fetch education');
    return res.json();
  },

  // Projects
  getProjects: async (featured?: boolean): Promise<IProject[]> => {
    const url = featured ? `${API_URL}/projects/?featured=true` : `${API_URL}/projects/`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch projects');
    const projects: IProject[] = await res.json();
    return projects.map((project) => ({
      ...project,
      image: getProjectImageUrl(project.image),
    }));
  },

  // Services
  getServices: async (): Promise<IService[]> => {
    const res = await fetch(`${API_URL}/services/`);
    if (!res.ok) throw new Error('Failed to fetch services');
    return res.json();
  },

  // Experience
  getExperience: async (): Promise<IExperience[]> => {
    const res = await fetch(`${API_URL}/experience/`);
    if (!res.ok) throw new Error('Failed to fetch experience');
    return res.json();
  },

  // Contact
  sendContact: async (data: { name: string; email: string; message: string }) => {
    const res = await fetch(`${API_URL}/contact/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to send message');
    return res.json();
  },
};