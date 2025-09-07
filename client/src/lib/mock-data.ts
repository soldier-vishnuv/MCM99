// This file provides typed interfaces and utilities for working with the application data
// All actual data comes from the backend storage, this just provides type safety and helpers

export interface DashboardStats {
  careerMatches: number;
  skillsDeveloped: number;
  roadmapProgress: number;
  achievements: number;
}

export interface CareerMatch {
  id: string;
  matchPercentage: number;
  strengths: string[];
  gaps: string[];
  career?: {
    id: string;
    title: string;
    description: string;
    icon: string;
    gradient: string;
    requiredSkills: string[];
    averageSalary?: number;
    growthRate?: string;
    demandScore?: number;
  };
}

export interface UserSkill {
  id: string;
  proficiency: number;
  skill?: {
    id: string;
    name: string;
    category: string;
    description?: string;
  };
}

export interface Achievement {
  id: string;
  type: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  earnedAt: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  skills: string[];
  resources: Resource[];
  milestones: Milestone[];
  completed: boolean;
}

export interface Resource {
  title: string;
  type: 'course' | 'book' | 'video' | 'article' | 'project';
  url?: string;
  provider?: string;
  duration?: string;
}

export interface Milestone {
  title: string;
  description: string;
  completed: boolean;
}

export interface Roadmap {
  id: string;
  title: string;
  phases: RoadmapPhase[];
  currentPhase: number;
  progress: number;
}

export interface DashboardData {
  user: {
    id: string;
    name: string;
    email: string;
    streak: number;
    profileImage?: string;
  };
  stats: DashboardStats;
  careerMatches: CareerMatch[];
  userSkills: UserSkill[];
  roadmaps: Roadmap[];
  achievements: Achievement[];
}

// Utility functions for data processing
export const getSkillProficiencyLevel = (proficiency: number): string => {
  if (proficiency >= 80) return "Expert";
  if (proficiency >= 60) return "Intermediate";
  return "Beginner";
};

export const getSkillProficiencyColor = (proficiency: number): string => {
  if (proficiency >= 80) return "text-secondary";
  if (proficiency >= 60) return "text-primary";
  return "text-muted-foreground";
};

export const formatMatchPercentage = (percentage: number): string => {
  return `${percentage}%`;
};

export const getAchievementIcon = (type: string): string => {
  switch (type) {
    case "skill":
      return "fas fa-target";
    case "assessment":
      return "fas fa-star";
    case "milestone":
      return "fas fa-trophy";
    default:
      return "fas fa-award";
  }
};

export const getAchievementColors = (color: string) => {
  const colorMap: Record<string, { text: string; bg: string }> = {
    "text-primary": { text: "text-primary", bg: "bg-primary/10" },
    "text-secondary": { text: "text-secondary", bg: "bg-secondary/10" },
    "text-accent": { text: "text-accent", bg: "bg-accent/10" },
    "text-orange-500": { text: "text-orange-500", bg: "bg-orange-100" },
  };
  
  return colorMap[color] || colorMap["text-primary"];
};

// Career gradient mappings for consistent styling
export const careerGradients: Record<string, string> = {
  "Software Engineer": "from-blue-500 to-purple-600",
  "Data Scientist": "from-green-500 to-blue-600", 
  "UX Designer": "from-purple-500 to-pink-600",
  "Product Manager": "from-orange-500 to-red-600",
};

// Icon mappings for careers
export const careerIcons: Record<string, string> = {
  "Software Engineer": "fas fa-code",
  "Data Scientist": "fas fa-chart-bar",
  "UX Designer": "fas fa-palette",
  "Product Manager": "fas fa-rocket",
};

// Skill category colors
export const skillCategoryColors: Record<string, string> = {
  "Technical": "text-primary",
  "Cognitive": "text-secondary", 
  "Soft Skills": "text-accent",
  "Management": "text-orange-500",
  "Creative": "text-purple-500",
  "Design": "text-pink-500",
};
