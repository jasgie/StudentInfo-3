import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { javaCompiler } from "./services/javaCompiler";
import { insertCodeSubmissionSchema } from "@shared/schema";
import { z } from "zod";

const runCodeSchema = z.object({
  code: z.string(),
  studentName: z.string().optional().default("Guest"),
});

const downloadCodeSchema = z.object({
  code: z.string(),
  fileName: z.string().optional().default("Student.java"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Compile and run Java code
  app.post("/api/compile", async (req, res) => {
    try {
      const { code, studentName } = runCodeSchema.parse(req.body);
      
      // Compile and run the code
      const result = await javaCompiler.compileAndRun(code);
      
      // Validate the code structure
      const stepValidation = javaCompiler.validateStudentClass(code);
      
      // Check if output matches expected result
      let outputMatches = false;
      if (result.success && result.output) {
        outputMatches = await javaCompiler.validateExpectedOutput(result.output);
      }
      
      // Save submission to storage
      await storage.createCodeSubmission({
        studentName,
        code,
        output: result.output || result.error || "",
        isSuccessful: result.success && outputMatches,
      });
      
      // Update progress if successful
      if (result.success) {
        const completedSteps = stepValidation
          .filter(step => step.completed)
          .map(step => step.stepNumber.toString());
          
        await storage.updateLabProgress(studentName, {
          currentStep: completedSteps.length + 1,
          completedSteps,
        });
      }
      
      res.json({
        ...result,
        stepValidation,
        outputMatches,
        completedSteps: stepValidation.filter(step => step.completed).length,
        totalSteps: stepValidation.length,
      });
      
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        error: error.message || "Invalid request" 
      });
    }
  });
  
  // Download Java file
  app.post("/api/download", async (req, res) => {
    try {
      const { code, fileName } = downloadCodeSchema.parse(req.body);
      
      res.setHeader('Content-Type', 'application/java-archive');
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
      res.send(code);
      
    } catch (error: any) {
      res.status(400).json({ 
        error: error.message || "Invalid request" 
      });
    }
  });
  
  // Get student progress
  app.get("/api/progress/:studentName", async (req, res) => {
    try {
      const { studentName } = req.params;
      const progress = await storage.getLabProgress(studentName);
      
      if (!progress) {
        // Return default progress for new students
        res.json({
          currentStep: 1,
          completedSteps: [],
          completionPercentage: 0,
        });
        return;
      }
      
      const completionPercentage = Math.round(((progress.completedSteps?.length || 0) / 4) * 100);
      
      res.json({
        ...progress,
        completionPercentage,
      });
      
    } catch (error: any) {
      res.status(500).json({ 
        error: error.message || "Failed to get progress" 
      });
    }
  });
  
  // Get student submissions history
  app.get("/api/submissions/:studentName", async (req, res) => {
    try {
      const { studentName } = req.params;
      const submissions = await storage.getCodeSubmissionsByStudent(studentName);
      
      res.json(submissions);
      
    } catch (error: any) {
      res.status(500).json({ 
        error: error.message || "Failed to get submissions" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
