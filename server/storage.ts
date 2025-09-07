import { 
  type User, type InsertUser, type Career, type InsertCareer,
  type Skill, type InsertSkill, type Assessment, type InsertAssessment,
  type UserSkill, type InsertUserSkill, type CareerMatch, type InsertCareerMatch,
  type Roadmap, type InsertRoadmap, type Achievement, type InsertAchievement,
  type AssessmentQuestion, type AssessmentResults, type RoadmapPhase
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Career operations
  getCareers(): Promise<Career[]>;
  getCareer(id: string): Promise<Career | undefined>;
  createCareer(career: InsertCareer): Promise<Career>;

  // Skill operations
  getSkills(): Promise<Skill[]>;
  getSkill(id: string): Promise<Skill | undefined>;
  createSkill(skill: InsertSkill): Promise<Skill>;

  // Assessment operations
  getUserAssessments(userId: string): Promise<Assessment[]>;
  getAssessment(id: string): Promise<Assessment | undefined>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  updateAssessment(id: string, updates: Partial<InsertAssessment>): Promise<Assessment | undefined>;

  // User skill operations
  getUserSkills(userId: string): Promise<UserSkill[]>;
  createUserSkill(userSkill: InsertUserSkill): Promise<UserSkill>;
  updateUserSkill(userId: string, skillId: string, proficiency: number): Promise<UserSkill | undefined>;

  // Career match operations
  getUserCareerMatches(userId: string): Promise<CareerMatch[]>;
  createCareerMatch(careerMatch: InsertCareerMatch): Promise<CareerMatch>;

  // Roadmap operations
  getUserRoadmaps(userId: string): Promise<Roadmap[]>;
  getRoadmap(id: string): Promise<Roadmap | undefined>;
  createRoadmap(roadmap: InsertRoadmap): Promise<Roadmap>;
  updateRoadmap(id: string, updates: Partial<InsertRoadmap>): Promise<Roadmap | undefined>;

  // Achievement operations
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private careers: Map<string, Career> = new Map();
  private skills: Map<string, Skill> = new Map();
  private assessments: Map<string, Assessment> = new Map();
  private userSkills: Map<string, UserSkill> = new Map();
  private careerMatches: Map<string, CareerMatch> = new Map();
  private roadmaps: Map<string, Roadmap> = new Map();
  private achievements: Map<string, Achievement> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize skills
    const skillsData: InsertSkill[] = [
      { name: "Programming", category: "Technical", description: "Writing and understanding code" },
      { name: "Problem Solving", category: "Cognitive", description: "Analytical thinking and solution finding" },
      { name: "Communication", category: "Soft Skills", description: "Verbal and written communication" },
      { name: "Teamwork", category: "Soft Skills", description: "Collaborative work abilities" },
      { name: "Leadership", category: "Management", description: "Leading teams and projects" },
      { name: "Creativity", category: "Creative", description: "Creative thinking and innovation" },
      { name: "Data Analysis", category: "Technical", description: "Analyzing and interpreting data" },
      { name: "Machine Learning", category: "Technical", description: "ML algorithms and implementation" },
      { name: "User Experience Design", category: "Design", description: "Designing user-centered experiences" },
      { name: "Project Management", category: "Management", description: "Managing projects and timelines" }
    ];

    skillsData.forEach(skill => {
      const id = randomUUID();
      this.skills.set(id, { ...skill, id });
    });

    // Initialize careers
    const careersData: InsertCareer[] = [
      {
        title: "Software Engineer",
        description: "Build applications and systems",
        icon: "fas fa-code",
        gradient: "from-blue-500 to-purple-600",
        requiredSkills: ["Programming", "Problem Solving", "Teamwork"],
        averageSalary: 95000,
        growthRate: "22%",
        demandScore: 95
      },
      {
        title: "Data Scientist",
        description: "Analyze data to derive insights",
        icon: "fas fa-chart-bar",
        gradient: "from-green-500 to-blue-600",
        requiredSkills: ["Data Analysis", "Programming", "Machine Learning"],
        averageSalary: 110000,
        growthRate: "31%",
        demandScore: 90
      },
      {
        title: "UX Designer",
        description: "Design user experiences",
        icon: "fas fa-palette",
        gradient: "from-purple-500 to-pink-600",
        requiredSkills: ["User Experience Design", "Creativity", "Communication"],
        averageSalary: 75000,
        growthRate: "13%",
        demandScore: 85
      },
      {
        title: "Product Manager",
        description: "Lead product development",
        icon: "fas fa-rocket",
        gradient: "from-orange-500 to-red-600",
        requiredSkills: ["Project Management", "Leadership", "Communication"],
        averageSalary: 120000,
        growthRate: "19%",
        demandScore: 88
      }
    ];

    careersData.forEach(career => {
      const id = randomUUID();
      this.careers.set(id, { ...career, id });
    });

    // Create a demo user
    const demoUser: User = {
      id: randomUUID(),
      username: "demo",
      password: "demo123",
      name: "Alex Thompson",
      email: "alex@example.com",
      streak: 7,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      createdAt: new Date()
    };
    this.users.set(demoUser.id, demoUser);

    // Initialize demo user skills
    const userSkillsData = [
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[0], proficiency: 85 }, // Programming
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[1], proficiency: 92 }, // Problem Solving
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[2], proficiency: 78 }, // Communication
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[3], proficiency: 88 }, // Teamwork
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[4], proficiency: 65 }, // Leadership
      { userId: demoUser.id, skillId: Array.from(this.skills.keys())[5], proficiency: 75 }  // Creativity
    ];

    userSkillsData.forEach(userSkill => {
      const id = randomUUID();
      this.userSkills.set(id, { ...userSkill, id, assessedAt: new Date() });
    });

    // Initialize career matches for demo user
    const careerMatchesData = [
      { userId: demoUser.id, careerId: Array.from(this.careers.keys())[0], matchPercentage: 94, strengths: ["Programming", "Problem Solving"], gaps: ["Leadership"] },
      { userId: demoUser.id, careerId: Array.from(this.careers.keys())[1], matchPercentage: 87, strengths: ["Problem Solving"], gaps: ["Data Analysis", "Machine Learning"] },
      { userId: demoUser.id, careerId: Array.from(this.careers.keys())[2], matchPercentage: 82, strengths: ["Creativity", "Communication"], gaps: ["User Experience Design"] }
    ];

    careerMatchesData.forEach(match => {
      const id = randomUUID();
      this.careerMatches.set(id, { ...match, id, calculatedAt: new Date() });
    });

    // Initialize achievements for demo user
    const achievementsData = [
      { userId: demoUser.id, type: "skill", title: "Python Expert", description: "Mastered Python programming", icon: "fas fa-code", color: "text-primary" },
      { userId: demoUser.id, type: "skill", title: "SQL Master", description: "Advanced SQL skills", icon: "fas fa-database", color: "text-secondary" },
      { userId: demoUser.id, type: "assessment", title: "Problem Solver", description: "Excellent problem-solving skills", icon: "fas fa-brain", color: "text-accent" },
      { userId: demoUser.id, type: "milestone", title: "First Milestone", description: "Completed first learning milestone", icon: "fas fa-trophy", color: "text-orange-500" }
    ];

    achievementsData.forEach(achievement => {
      const id = randomUUID();
      this.achievements.set(id, { ...achievement, id, earnedAt: new Date() });
    });

    // Initialize roadmap for demo user
    const phases: RoadmapPhase[] = [
      {
        id: "phase-1",
        title: "Foundation Phase",
        description: "Build fundamental programming skills",
        duration: "3 months",
        skills: ["Programming", "Problem Solving"],
        resources: [
          { title: "Python Fundamentals", type: "course", provider: "Coursera", duration: "4 weeks" },
          { title: "Data Structures & Algorithms", type: "course", provider: "edX", duration: "6 weeks" }
        ],
        milestones: [
          { title: "Complete Python Basics", description: "Finish Python fundamentals course", completed: true },
          { title: "Build First Project", description: "Create a console application", completed: true }
        ],
        completed: true
      },
      {
        id: "phase-2",
        title: "Skill Development",
        description: "Develop intermediate to advanced skills",
        duration: "6 months",
        skills: ["Programming", "Teamwork", "Communication"],
        resources: [
          { title: "Advanced Python", type: "course", provider: "Udemy", duration: "8 weeks" },
          { title: "Software Engineering Principles", type: "book", duration: "4 weeks" }
        ],
        milestones: [
          { title: "Complete Advanced Course", description: "Finish advanced programming course", completed: false },
          { title: "Contribute to Open Source", description: "Make first open source contribution", completed: false }
        ],
        completed: false
      },
      {
        id: "phase-3",
        title: "Specialization",
        description: "Specialize in chosen technology stack",
        duration: "4 months",
        skills: ["Programming", "Leadership", "Project Management"],
        resources: [
          { title: "System Design", type: "course", provider: "System Design Interview", duration: "6 weeks" },
          { title: "Tech Leadership", type: "book", duration: "3 weeks" }
        ],
        milestones: [
          { title: "Lead a Project", description: "Successfully lead a development project", completed: false },
          { title: "System Design Certification", description: "Complete system design course", completed: false }
        ],
        completed: false
      }
    ];

    const roadmap: Roadmap = {
      id: randomUUID(),
      userId: demoUser.id,
      careerId: Array.from(this.careers.keys())[0],
      title: "Software Engineer Roadmap",
      phases,
      currentPhase: 1,
      progress: 68,
      createdAt: new Date()
    };
    this.roadmaps.set(roadmap.id, roadmap);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Career operations
  async getCareers(): Promise<Career[]> {
    return Array.from(this.careers.values());
  }

  async getCareer(id: string): Promise<Career | undefined> {
    return this.careers.get(id);
  }

  async createCareer(insertCareer: InsertCareer): Promise<Career> {
    const id = randomUUID();
    const career: Career = { ...insertCareer, id };
    this.careers.set(id, career);
    return career;
  }

  // Skill operations
  async getSkills(): Promise<Skill[]> {
    return Array.from(this.skills.values());
  }

  async getSkill(id: string): Promise<Skill | undefined> {
    return this.skills.get(id);
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const skill: Skill = { ...insertSkill, id };
    this.skills.set(id, skill);
    return skill;
  }

  // Assessment operations
  async getUserAssessments(userId: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(assessment => assessment.userId === userId);
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    return this.assessments.get(id);
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const id = randomUUID();
    const assessment: Assessment = { ...insertAssessment, id, createdAt: new Date() };
    this.assessments.set(id, assessment);
    return assessment;
  }

  async updateAssessment(id: string, updates: Partial<InsertAssessment>): Promise<Assessment | undefined> {
    const assessment = this.assessments.get(id);
    if (!assessment) return undefined;
    const updatedAssessment = { ...assessment, ...updates };
    this.assessments.set(id, updatedAssessment);
    return updatedAssessment;
  }

  // User skill operations
  async getUserSkills(userId: string): Promise<UserSkill[]> {
    return Array.from(this.userSkills.values()).filter(userSkill => userSkill.userId === userId);
  }

  async createUserSkill(insertUserSkill: InsertUserSkill): Promise<UserSkill> {
    const id = randomUUID();
    const userSkill: UserSkill = { ...insertUserSkill, id, assessedAt: new Date() };
    this.userSkills.set(id, userSkill);
    return userSkill;
  }

  async updateUserSkill(userId: string, skillId: string, proficiency: number): Promise<UserSkill | undefined> {
    const userSkill = Array.from(this.userSkills.values()).find(
      us => us.userId === userId && us.skillId === skillId
    );
    if (!userSkill) return undefined;
    userSkill.proficiency = proficiency;
    userSkill.assessedAt = new Date();
    this.userSkills.set(userSkill.id, userSkill);
    return userSkill;
  }

  // Career match operations
  async getUserCareerMatches(userId: string): Promise<CareerMatch[]> {
    return Array.from(this.careerMatches.values()).filter(match => match.userId === userId);
  }

  async createCareerMatch(insertCareerMatch: InsertCareerMatch): Promise<CareerMatch> {
    const id = randomUUID();
    const careerMatch: CareerMatch = { ...insertCareerMatch, id, calculatedAt: new Date() };
    this.careerMatches.set(id, careerMatch);
    return careerMatch;
  }

  // Roadmap operations
  async getUserRoadmaps(userId: string): Promise<Roadmap[]> {
    return Array.from(this.roadmaps.values()).filter(roadmap => roadmap.userId === userId);
  }

  async getRoadmap(id: string): Promise<Roadmap | undefined> {
    return this.roadmaps.get(id);
  }

  async createRoadmap(insertRoadmap: InsertRoadmap): Promise<Roadmap> {
    const id = randomUUID();
    const roadmap: Roadmap = { ...insertRoadmap, id, createdAt: new Date() };
    this.roadmaps.set(id, roadmap);
    return roadmap;
  }

  async updateRoadmap(id: string, updates: Partial<InsertRoadmap>): Promise<Roadmap | undefined> {
    const roadmap = this.roadmaps.get(id);
    if (!roadmap) return undefined;
    const updatedRoadmap = { ...roadmap, ...updates };
    this.roadmaps.set(id, updatedRoadmap);
    return updatedRoadmap;
  }

  // Achievement operations
  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(achievement => achievement.userId === userId);
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { ...insertAchievement, id, earnedAt: new Date() };
    this.achievements.set(id, achievement);
    return achievement;
  }
}

export const storage = new MemStorage();
