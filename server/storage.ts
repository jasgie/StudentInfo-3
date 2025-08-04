import { 
  type CodeSubmission, 
  type InsertCodeSubmission,
  type LabProgress,
  type InsertLabProgress 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Code submissions
  createCodeSubmission(submission: InsertCodeSubmission): Promise<CodeSubmission>;
  getCodeSubmissionsByStudent(studentName: string): Promise<CodeSubmission[]>;
  
  // Lab progress
  getLabProgress(studentName: string): Promise<LabProgress | undefined>;
  updateLabProgress(studentName: string, progress: Partial<InsertLabProgress>): Promise<LabProgress>;
}

export class MemStorage implements IStorage {
  private codeSubmissions: Map<string, CodeSubmission>;
  private labProgress: Map<string, LabProgress>;

  constructor() {
    this.codeSubmissions = new Map();
    this.labProgress = new Map();
  }

  async createCodeSubmission(insertSubmission: InsertCodeSubmission): Promise<CodeSubmission> {
    const id = randomUUID();
    const submission: CodeSubmission = {
      ...insertSubmission,
      id,
      output: insertSubmission.output || null,
      isSuccessful: insertSubmission.isSuccessful || null,
      createdAt: new Date(),
    };
    this.codeSubmissions.set(id, submission);
    return submission;
  }

  async getCodeSubmissionsByStudent(studentName: string): Promise<CodeSubmission[]> {
    return Array.from(this.codeSubmissions.values()).filter(
      (submission) => submission.studentName === studentName
    );
  }

  async getLabProgress(studentName: string): Promise<LabProgress | undefined> {
    return Array.from(this.labProgress.values()).find(
      (progress) => progress.studentName === studentName
    );
  }

  async updateLabProgress(studentName: string, progressUpdate: Partial<InsertLabProgress>): Promise<LabProgress> {
    const existing = await this.getLabProgress(studentName);
    
    if (existing) {
      const updated: LabProgress = {
        ...existing,
        ...progressUpdate,
        lastUpdated: new Date(),
      };
      this.labProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const newProgress: LabProgress = {
        id,
        studentName,
        currentStep: 1,
        completedSteps: [],
        ...progressUpdate,
        lastUpdated: new Date(),
      };
      this.labProgress.set(id, newProgress);
      return newProgress;
    }
  }
}

export const storage = new MemStorage();
