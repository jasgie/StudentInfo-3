import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const codeSubmissions = pgTable("code_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentName: text("student_name").notNull(),
  code: text("code").notNull(),
  output: text("output"),
  isSuccessful: boolean("is_successful").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const labProgress = pgTable("lab_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentName: text("student_name").notNull(),
  currentStep: integer("current_step").default(1),
  completedSteps: text("completed_steps").array().default([]),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const insertCodeSubmissionSchema = createInsertSchema(codeSubmissions).omit({
  id: true,
  createdAt: true,
});

export const insertLabProgressSchema = createInsertSchema(labProgress).omit({
  id: true,
  lastUpdated: true,
});

export type CodeSubmission = typeof codeSubmissions.$inferSelect;
export type InsertCodeSubmission = z.infer<typeof insertCodeSubmissionSchema>;
export type LabProgress = typeof labProgress.$inferSelect;
export type InsertLabProgress = z.infer<typeof insertLabProgressSchema>;

// Java compilation result type
export interface JavaCompilationResult {
  success: boolean;
  output?: string;
  error?: string;
  compilationTime?: number;
}

// Lab step validation result
export interface StepValidationResult {
  stepNumber: number;
  completed: boolean;
  feedback: string;
  hints?: string[];
}
