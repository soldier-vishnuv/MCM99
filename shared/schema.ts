import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  streak: integer("streak").default(0),
  profileImage: text("profile_image"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const careers = pgTable("careers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  gradient: text("gradient").notNull(),
  requiredSkills: jsonb("required_skills").$type<string[]>().notNull(),
  averageSalary: integer("average_salary"),
  growthRate: text("growth_rate"),
  demandScore: integer("demand_score").default(0),
});

export const skills = pgTable("skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  category: text("category").notNull(),
  description: text("description"),
});

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  questions: jsonb("questions").$type<AssessmentQuestion[]>().notNull(),
  answers: jsonb("answers").$type<AssessmentAnswer[]>().notNull(),
  results: jsonb("results").$type<AssessmentResults>(),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userSkills = pgTable("user_skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  skillId: varchar("skill_id").references(() => skills.id).notNull(),
  proficiency: integer("proficiency").notNull(), // 0-100
  assessedAt: timestamp("assessed_at").defaultNow(),
});

export const careerMatches = pgTable("career_matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  careerId: varchar("career_id").references(() => careers.id).notNull(),
  matchPercentage: integer("match_percentage").notNull(),
  strengths: jsonb("strengths").$type<string[]>().notNull(),
  gaps: jsonb("gaps").$type<string[]>().notNull(),
  calculatedAt: timestamp("calculated_at").defaultNow(),
});

export const roadmaps = pgTable("roadmaps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  careerId: varchar("career_id").references(() => careers.id).notNull(),
  title: text("title").notNull(),
  phases: jsonb("phases").$type<RoadmapPhase[]>().notNull(),
  currentPhase: integer("current_phase").default(0),
  progress: integer("progress").default(0), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  type: text("type").notNull(), // 'skill', 'assessment', 'milestone', etc.
  title: text("title").notNull(),
  description: text("description"),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Types for complex JSON fields
export type AssessmentQuestion = {
  id: string;
  text: string;
  type: 'multiple-choice' | 'rating' | 'ranking';
  options?: string[];
  category: 'personality' | 'interests' | 'values' | 'skills';
};

export type AssessmentAnswer = {
  questionId: string;
  answer: string | number | string[];
};

export type AssessmentResults = {
  personalityTraits: Record<string, number>;
  interests: Record<string, number>;
  values: Record<string, number>;
  skillAreas: Record<string, number>;
  overallScore: number;
};

export type RoadmapPhase = {
  id: string;
  title: string;
  description: string;
  duration: string;
  skills: string[];
  resources: Resource[];
  milestones: Milestone[];
  completed: boolean;
};

export type Resource = {
  title: string;
  type: 'course' | 'book' | 'video' | 'article' | 'project';
  url?: string;
  provider?: string;
  duration?: string;
};

export type Milestone = {
  title: string;
  description: string;
  completed: boolean;
};

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCareerSchema = createInsertSchema(careers).omit({
  id: true,
});

export const insertSkillSchema = createInsertSchema(skills).omit({
  id: true,
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export const insertUserSkillSchema = createInsertSchema(userSkills).omit({
  id: true,
  assessedAt: true,
});

export const insertCareerMatchSchema = createInsertSchema(careerMatches).omit({
  id: true,
  calculatedAt: true,
});

export const insertRoadmapSchema = createInsertSchema(roadmaps).omit({
  id: true,
  createdAt: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  earnedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Career = typeof careers.$inferSelect;
export type InsertCareer = z.infer<typeof insertCareerSchema>;
export type Skill = typeof skills.$inferSelect;
export type InsertSkill = z.infer<typeof insertSkillSchema>;
export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type UserSkill = typeof userSkills.$inferSelect;
export type InsertUserSkill = z.infer<typeof insertUserSkillSchema>;
export type CareerMatch = typeof careerMatches.$inferSelect;
export type InsertCareerMatch = z.infer<typeof insertCareerMatchSchema>;
export type Roadmap = typeof roadmaps.$inferSelect;
export type InsertRoadmap = z.infer<typeof insertRoadmapSchema>;
export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
