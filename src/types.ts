export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Full-Stack' | 'Mobile iOS' | 'Frontend' | 'System';
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  level: 'Strong Foundation' | 'Developing' | 'Currently Exploring';
  iconName: string;
  skills: {
    name: string;
    icon: string;
    level: string;
    description: string;
    badge?: string;
  }[];
}

export interface TimelineMilestone {
  year: string;
  stage: string;
  title: string;
  role: string;
  focus: string[];
  description: string;
  icon: string;
  status: 'In Progress' | 'Upcoming' | 'Vision Target';
  tags: string[];
}

export interface VisionPillar {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  description: string;
  points: string[];
  roles: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  year: string;
  status: string;
  location: string;
  description: string;
  highlights: string[];
  coursework: string[];
}
