import { exec, spawn } from "child_process";
import { promises as fs } from "fs";
import path from "path";
import { promisify } from "util";
import type { JavaCompilationResult, StepValidationResult } from "@shared/schema";

const execAsync = promisify(exec);

export class JavaCompiler {
  private tempDir: string;

  constructor() {
    this.tempDir = path.join(process.cwd(), "temp");
    this.ensureTempDir();
  }

  private async ensureTempDir(): Promise<void> {
    try {
      await fs.access(this.tempDir);
    } catch {
      await fs.mkdir(this.tempDir, { recursive: true });
    }
  }

  async compileAndRun(javaCode: string, className: string = "Student"): Promise<JavaCompilationResult> {
    const startTime = Date.now();
    const fileName = `${className}.java`;
    const filePath = path.join(this.tempDir, fileName);

    try {
      // Write Java code to file
      await fs.writeFile(filePath, javaCode);

      // Compile Java code
      const compileCommand = `javac "${filePath}"`;
      const { stderr: compileError } = await execAsync(compileCommand);

      if (compileError) {
        return {
          success: false,
          error: this.formatCompilerError(compileError),
          compilationTime: Date.now() - startTime,
        };
      }

      // Run the compiled Java program
      const classPath = this.tempDir;
      const runCommand = `java -cp "${classPath}" ${className}`;
      const { stdout: output, stderr: runtimeError } = await execAsync(runCommand);

      if (runtimeError) {
        return {
          success: false,
          error: this.formatRuntimeError(runtimeError),
          compilationTime: Date.now() - startTime,
        };
      }

      return {
        success: true,
        output: output.trim(),
        compilationTime: Date.now() - startTime,
      };

    } catch (error: any) {
      return {
        success: false,
        error: `Execution error: ${error.message}`,
        compilationTime: Date.now() - startTime,
      };
    } finally {
      // Clean up temporary files
      try {
        await fs.unlink(filePath);
        await fs.unlink(path.join(this.tempDir, `${className}.class`));
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  validateStudentClass(javaCode: string): StepValidationResult[] {
    const results: StepValidationResult[] = [];

    // Step 1: Check class declaration
    const classDeclarationRegex = /public\s+class\s+Student/;
    results.push({
      stepNumber: 1,
      completed: classDeclarationRegex.test(javaCode),
      feedback: classDeclarationRegex.test(javaCode) 
        ? "Great! You've declared the Student class correctly."
        : "Make sure to declare your class as 'public class Student'.",
      hints: ["Remember: public class Student { ... }"]
    });

    // Step 2: Check private attributes
    const hasName = /private\s+String\s+name/.test(javaCode);
    const hasAge = /private\s+int\s+age/.test(javaCode);
    const hasCourse = /private\s+String\s+course/.test(javaCode);
    const allAttributesPresent = hasName && hasAge && hasCourse;

    results.push({
      stepNumber: 2,
      completed: allAttributesPresent,
      feedback: allAttributesPresent 
        ? "Excellent! All three private attributes are declared correctly."
        : "Make sure you have all three private attributes: String name, int age, String course.",
      hints: [
        "Use 'private' keyword for encapsulation",
        "String name;",
        "int age;", 
        "String course;"
      ]
    });

    // Step 3: Check displayInfo method
    const hasDisplayInfo = /public\s+void\s+displayInfo\s*\(\s*\)/.test(javaCode);
    results.push({
      stepNumber: 3,
      completed: hasDisplayInfo,
      feedback: hasDisplayInfo 
        ? "Perfect! Your displayInfo() method is declared correctly."
        : "Add a public void displayInfo() method to display student information.",
      hints: ["public void displayInfo() { ... }"]
    });

    // Step 4: Check main method
    const hasMainMethod = /public\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)/.test(javaCode);
    results.push({
      stepNumber: 4,
      completed: hasMainMethod,
      feedback: hasMainMethod 
        ? "Awesome! Your main method is set up correctly."
        : "Don't forget to add the main method to test your Student class.",
      hints: ["public static void main(String[] args) { ... }"]
    });

    return results;
  }

  async validateExpectedOutput(output: string): Promise<boolean> {
    const expectedLines = [
      "Student Name: Jastine Gatdula",
      "Age: 24",
      "Course: BSIT"
    ];

    const outputLines = output.split('\n').map(line => line.trim());
    
    return expectedLines.every(expectedLine => 
      outputLines.some(outputLine => outputLine.includes(expectedLine))
    );
  }

  private formatCompilerError(error: string): string {
    // Make compiler errors more beginner-friendly
    if (error.includes("class, interface, or enum expected")) {
      return "It looks like there's a syntax error in your class structure. Make sure your class is properly declared with opening and closing braces.";
    }
    if (error.includes("cannot find symbol")) {
      return "There's a variable or method name that Java doesn't recognize. Check your spelling and make sure all variables are declared.";
    }
    if (error.includes("';' expected")) {
      return "Don't forget to add semicolons (;) at the end of your statements!";
    }
    
    return `Compilation error: ${error}`;
  }

  private formatRuntimeError(error: string): string {
    if (error.includes("Could not find or load main class")) {
      return "Make sure your class name matches the filename and you have a main method.";
    }
    
    return `Runtime error: ${error}`;
  }
}

export const javaCompiler = new JavaCompiler();
