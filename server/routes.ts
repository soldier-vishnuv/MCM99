import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertAssessmentSchema, type AssessmentQuestion, type AssessmentResults } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo user for quick access
  app.get("/api/demo-user", async (req, res) => {
    try {
      const demoUser = await storage.getUserByUsername("demo");
      if (!demoUser) {
        return res.status(404).json({ message: "Demo user not found" });
      }
      res.json(demoUser);
    } catch (error) {
      res.status(500).json({ message: "Failed to get demo user" });
    }
  });

  // Get user dashboard data
  app.get("/api/users/:id/dashboard", async (req, res) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const [careerMatches, userSkills, roadmaps, achievements, skills, careers] = await Promise.all([
        storage.getUserCareerMatches(id),
        storage.getUserSkills(id),
        storage.getUserRoadmaps(id),
        storage.getUserAchievements(id),
        storage.getSkills(),
        storage.getCareers()
      ]);

      // Enrich career matches with career details
      const enrichedMatches = careerMatches.map(match => {
        const career = careers.find(c => c.id === match.careerId);
        return { ...match, career };
      });

      // Enrich user skills with skill details
      const enrichedSkills = userSkills.map(userSkill => {
        const skill = skills.find(s => s.id === userSkill.skillId);
        return { ...userSkill, skill };
      });

      // Calculate stats
      const stats = {
        careerMatches: careerMatches.length,
        skillsDeveloped: userSkills.filter(s => s.proficiency >= 70).length,
        roadmapProgress: roadmaps[0]?.progress || 0,
        achievements: achievements.length
      };

      res.json({
        user,
        stats,
        careerMatches: enrichedMatches,
        userSkills: enrichedSkills,
        roadmaps,
        achievements
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get dashboard data" });
    }
  });

  // Get all careers
  app.get("/api/careers", async (req, res) => {
    try {
      const careers = await storage.getCareers();
      res.json(careers);
    } catch (error) {
      res.status(500).json({ message: "Failed to get careers" });
    }
  });

  // Get all skills
  app.get("/api/skills", async (req, res) => {
    try {
      const skills = await storage.getSkills();
      res.json(skills);
    } catch (error) {
      res.status(500).json({ message: "Failed to get skills" });
    }
  });

  // Get assessment questions
  app.get("/api/assessment/questions", async (req, res) => {
    try {
      const questions: AssessmentQuestion[] = [
        {
          id: "q1",
          text: "What motivates you most in your work?",
          type: "multiple-choice",
          category: "values",
          options: [
            "Solving complex problems and challenges",
            "Helping people and making a difference", 
            "Creating and building new things",
            "Leading teams and managing projects"
          ]
        },
        {
          id: "q2",
          text: "Which work environment do you prefer?",
          type: "multiple-choice",
          category: "personality",
          options: [
            "Quiet, focused individual work",
            "Collaborative team environments",
            "Fast-paced, dynamic settings",
            "Structured, organized workplaces"
          ]
        },
        {
          id: "q3",
          text: "How comfortable are you with technology?",
          type: "rating",
          category: "skills",
          options: ["1", "2", "3", "4", "5"]
        },
        {
          id: "q4",
          text: "What type of problems do you enjoy solving?",
          type: "multiple-choice",
          category: "interests",
          options: [
            "Logical, analytical problems",
            "Creative, design challenges",
            "People and relationship issues",
            "Strategic, business problems"
          ]
        },
        {
          id: "q5",
          text: "How important is work-life balance to you?",
          type: "rating",
          category: "values",
          options: ["1", "2", "3", "4", "5"]
        },
        {
          id: "q6",
          text: "Which activities do you find most engaging?",
          type: "multiple-choice",
          category: "interests",
          options: [
            "Writing code and building software",
            "Analyzing data and finding patterns",
            "Designing user interfaces and experiences",
            "Planning and organizing projects"
          ]
        },
        {
          id: "q7",
          text: "How do you prefer to learn new skills?",
          type: "multiple-choice",
          category: "personality",
          options: [
            "Hands-on practice and experimentation",
            "Reading documentation and books",
            "Watching tutorials and videos",
            "Learning from mentors and colleagues"
          ]
        },
        {
          id: "q8",
          text: "Rate your communication skills",
          type: "rating",
          category: "skills",
          options: ["1", "2", "3", "4", "5"]
        },
        {
          id: "q9",
          text: "What drives your career decisions?",
          type: "multiple-choice",
          category: "values",
          options: [
            "Salary and financial security",
            "Personal growth and learning",
            "Making an impact on society",
            "Recognition and career advancement"
          ]
        },
        {
          id: "q10",
          text: "How do you handle stress and pressure?",
          type: "multiple-choice",
          category: "personality",
          options: [
            "I thrive under pressure",
            "I manage it well with good planning",
            "I prefer low-stress environments",
            "I need support from others"
          ]
        }
      ];

      res.json({ questions });
    } catch (error) {
      res.status(500).json({ message: "Failed to get assessment questions" });
    }
  });

  // Submit assessment
  app.post("/api/assessment", async (req, res) => {
    try {
      const assessmentData = insertAssessmentSchema.parse(req.body);
      
      // Calculate assessment results
      const results = calculateAssessmentResults(assessmentData.answers);
      
      // Create assessment with results
      const assessment = await storage.createAssessment({
        ...assessmentData,
        results,
        completedAt: new Date()
      });

      // Generate career matches based on results
      await generateCareerMatches(assessmentData.userId, results);

      res.json(assessment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid assessment data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to submit assessment" });
    }
  });

  // Generate roadmap for a career
  app.post("/api/roadmap/generate", async (req, res) => {
    try {
      const { userId, careerId } = req.body;
      
      if (!userId || !careerId) {
        return res.status(400).json({ message: "User ID and Career ID are required" });
      }

      const career = await storage.getCareer(careerId);
      if (!career) {
        return res.status(404).json({ message: "Career not found" });
      }

      const roadmap = await generateRoadmap(userId, careerId, career.title);
      res.json(roadmap);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate roadmap" });
    }
  });

  // Get user roadmaps
  app.get("/api/users/:id/roadmaps", async (req, res) => {
    try {
      const { id } = req.params;
      const roadmaps = await storage.getUserRoadmaps(id);
      res.json(roadmaps);
    } catch (error) {
      res.status(500).json({ message: "Failed to get roadmaps" });
    }
  });

  // Update roadmap progress
  app.patch("/api/roadmaps/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const roadmap = await storage.updateRoadmap(id, updates);
      if (!roadmap) {
        return res.status(404).json({ message: "Roadmap not found" });
      }
      
      res.json(roadmap);
    } catch (error) {
      res.status(500).json({ message: "Failed to update roadmap" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function calculateAssessmentResults(answers: any[]): AssessmentResults {
  // Simple scoring algorithm
  const personalityTraits: Record<string, number> = {
    extroversion: 0,
    openness: 0,
    conscientiousness: 0,
    agreeableness: 0,
    neuroticism: 0
  };

  const interests: Record<string, number> = {
    technical: 0,
    creative: 0,
    analytical: 0,
    social: 0
  };

  const values: Record<string, number> = {
    autonomy: 0,
    impact: 0,
    security: 0,
    growth: 0
  };

  const skillAreas: Record<string, number> = {
    programming: 0,
    communication: 0,
    problemSolving: 0,
    leadership: 0
  };

  // Process answers and calculate scores
  answers.forEach(answer => {
    const { questionId, answer: response } = answer;
    
    switch (questionId) {
      case "q1":
        if (response === "Solving complex problems and challenges") {
          interests.analytical += 25;
          skillAreas.problemSolving += 20;
        } else if (response === "Creating and building new things") {
          interests.creative += 25;
          interests.technical += 20;
        }
        break;
      case "q2":
        if (response === "Collaborative team environments") {
          personalityTraits.extroversion += 25;
          personalityTraits.agreeableness += 20;
        }
        break;
      case "q3":
        const techComfort = parseInt(response as string);
        interests.technical += techComfort * 20;
        skillAreas.programming += techComfort * 15;
        break;
      case "q6":
        if (response === "Writing code and building software") {
          interests.technical += 30;
          skillAreas.programming += 25;
        } else if (response === "Analyzing data and finding patterns") {
          interests.analytical += 30;
          skillAreas.problemSolving += 25;
        }
        break;
      case "q8":
        const commSkill = parseInt(response as string);
        skillAreas.communication += commSkill * 20;
        break;
    }
  });

  const overallScore = Object.values({...personalityTraits, ...interests, ...values, ...skillAreas})
    .reduce((sum, score) => sum + score, 0) / 20;

  return {
    personalityTraits,
    interests,
    values,
    skillAreas,
    overallScore
  };
}

async function generateCareerMatches(userId: string, results: AssessmentResults) {
  const careers = await storage.getCareers();
  
  for (const career of careers) {
    let matchPercentage = 0;
    const strengths: string[] = [];
    const gaps: string[] = [];

    // Calculate match based on career requirements and user results
    if (career.title === "Software Engineer") {
      matchPercentage = Math.min(95, results.interests.technical + results.skillAreas.programming + 30);
      if (results.skillAreas.programming > 60) strengths.push("Programming");
      if (results.skillAreas.problemSolving > 60) strengths.push("Problem Solving");
      if (results.skillAreas.leadership < 50) gaps.push("Leadership");
    } else if (career.title === "Data Scientist") {
      matchPercentage = Math.min(95, results.interests.analytical + results.skillAreas.problemSolving + 20);
      if (results.interests.analytical > 60) strengths.push("Analytical Thinking");
      if (results.skillAreas.programming < 60) gaps.push("Programming");
    } else if (career.title === "UX Designer") {
      matchPercentage = Math.min(95, results.interests.creative + results.skillAreas.communication + 15);
      if (results.interests.creative > 60) strengths.push("Creativity");
      if (results.skillAreas.communication > 60) strengths.push("Communication");
    }

    if (matchPercentage > 50) {
      await storage.createCareerMatch({
        userId,
        careerId: career.id,
        matchPercentage,
        strengths,
        gaps
      });
    }
  }
}

async function generateRoadmap(userId: string, careerId: string, careerTitle: string) {
  // This would typically use AI, but for demo we'll use rule-based generation
  const phases = [
    {
      id: "phase-1",
      title: "Foundation Phase",
      description: `Build fundamental skills for ${careerTitle}`,
      duration: "3 months",
      skills: ["Programming", "Problem Solving"],
      resources: [
        { title: "Programming Fundamentals", type: "course", provider: "Coursera", duration: "4 weeks" },
        { title: "Introduction to Computer Science", type: "course", provider: "edX", duration: "6 weeks" }
      ],
      milestones: [
        { title: "Complete Basic Course", description: "Finish programming fundamentals", completed: false },
        { title: "Build First Project", description: "Create a simple application", completed: false }
      ],
      completed: false
    },
    {
      id: "phase-2", 
      title: "Skill Development",
      description: "Develop intermediate skills and gain experience",
      duration: "6 months",
      skills: ["Programming", "Teamwork", "Communication"],
      resources: [
        { title: "Advanced Programming", type: "course", provider: "Udemy", duration: "8 weeks" },
        { title: "Software Engineering Principles", type: "book", duration: "4 weeks" }
      ],
      milestones: [
        { title: "Complete Intermediate Course", description: "Finish advanced programming course", completed: false },
        { title: "Contribute to Open Source", description: "Make your first contribution", completed: false }
      ],
      completed: false
    },
    {
      id: "phase-3",
      title: "Specialization",
      description: "Specialize and become job-ready",
      duration: "4 months", 
      skills: ["Programming", "Leadership", "Project Management"],
      resources: [
        { title: "System Design", type: "course", provider: "System Design Course", duration: "6 weeks" },
        { title: "Tech Leadership", type: "book", duration: "3 weeks" }
      ],
      milestones: [
        { title: "Lead a Project", description: "Successfully lead a development project", completed: false },
        { title: "Get Certified", description: "Complete professional certification", completed: false }
      ],
      completed: false
    }
  ];

  return await storage.createRoadmap({
    userId,
    careerId,
    title: `${careerTitle} Roadmap`,
    phases,
    currentPhase: 0,
    progress: 0
  });
}
