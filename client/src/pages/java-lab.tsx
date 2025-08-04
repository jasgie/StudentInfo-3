import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { GraduationCap, Play, Download, HelpCircle } from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import InstructionsPanel from "@/components/InstructionsPanel";
import OutputPanel from "@/components/OutputPanel";
import StepGuide from "@/components/StepGuide";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const defaultCode = `public class Student {
    // Your code here - create attributes and methods
    
}`;

export default function JavaLab() {
  const [code, setCode] = useState(defaultCode);
  const [studentName] = useState("Guest"); // In a real app, this would come from authentication
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [lastResult, setLastResult] = useState<any>(null);
  const { toast } = useToast();

  // Get student progress
  const { data: progress } = useQuery({
    queryKey: ["/api/progress", studentName],
    refetchInterval: false,
    retry: false,
    refetchOnWindowFocus: false,
  });

  // Compile and run code mutation
  const compileMutation = useMutation({
    mutationFn: async (codeToRun: string) => {
      const response = await apiRequest("POST", "/api/compile", {
        code: codeToRun,
        studentName,
      });
      return response.json();
    },
    onSuccess: (result) => {
      setLastResult(result);
      setOutput(result.output || result.error || "No output");
      setIsRunning(false);

      if (result.success && result.outputMatches) {
        toast({
          title: "Excellent Work! 🎉",
          description: "Your code runs perfectly and matches the expected output!",
        });
      } else if (result.success) {
        toast({
          title: "Code Compiled Successfully",
          description: "Your code runs, but check if the output matches the requirements.",
        });
      } else {
        toast({
          title: "Compilation Error",
          description: result.error,
          variant: "destructive",
        });
      }

      // Invalidate progress query to refresh progress
      queryClient.invalidateQueries({ queryKey: ["/api/progress", studentName] });
    },
    onError: (error: any) => {
      console.error("Compilation error:", error);
      setIsRunning(false);
      setOutput(error?.message || "Failed to compile code");
      toast({
        title: "Error",
        description: "Failed to compile code. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Download code mutation
  const downloadMutation = useMutation({
    mutationFn: async (codeToDownload: string) => {
      const response = await apiRequest("POST", "/api/download", {
        code: codeToDownload,
        fileName: "Student.java",
      });
      return response.text();
    },
    onSuccess: (javaCode) => {
      // Create download link
      const blob = new Blob([javaCode], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Student.java";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Download Successful",
        description: "Your Student.java file has been downloaded!",
      });
    },
    onError: (error: any) => {
      console.error("Download error:", error);
      toast({
        title: "Download Failed",
        description: "Failed to download file. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRunCode = () => {
    if (code.trim() === "" || code.trim() === defaultCode.trim()) {
      toast({
        title: "No Code to Run",
        description: "Please write some Java code first!",
        variant: "destructive",
      });
      return;
    }

    setIsRunning(true);
    setOutput("");
    compileMutation.mutate(code);
  };

  const handleDownload = () => {
    if (code.trim() === "" || code.trim() === defaultCode.trim()) {
      toast({
        title: "No Code to Download",
        description: "Please write some Java code first!",
        variant: "destructive",
      });
      return;
    }

    downloadMutation.mutate(code);
  };

  const completionPercentage = (progress as any)?.completionPercentage || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-edu-blue p-2 rounded-lg">
                <GraduationCap className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900" data-testid="page-title">
                  Java OOP Learning Lab
                </h1>
                <p className="text-sm text-edu-gray">Student Class Assignment</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-edu-gray">Progress:</span>
                <div className="w-32">
                  <Progress value={completionPercentage} className="h-2" />
                </div>
                <span className="text-sm font-medium text-edu-gray" data-testid="progress-percentage">
                  {completionPercentage}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Instructions Panel */}
          <div className="lg:col-span-4">
            <InstructionsPanel />
          </div>

          {/* Code Editor and Output */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Code Editor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <i className="fas fa-code text-edu-blue"></i>
                  <h3 className="font-semibold text-gray-900">Student.java</h3>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    onClick={handleRunCode}
                    disabled={isRunning || compileMutation.isPending}
                    className="bg-edu-green hover:bg-green-600 text-white"
                    data-testid="button-run-code"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {isRunning ? "Running..." : "Run Code"}
                  </Button>
                  <Button
                    onClick={handleDownload}
                    disabled={downloadMutation.isPending}
                    className="bg-edu-blue hover:bg-blue-700 text-white"
                    data-testid="button-download"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
              
              <CodeEditor
                value={code}
                onChange={setCode}
                language="java"
                className="min-h-96"
              />
            </div>

            {/* Output Panel */}
            <OutputPanel
              output={output}
              isRunning={isRunning}
              result={lastResult}
              onClear={() => setOutput("")}
            />

            {/* Step Guide */}
            <StepGuide
              steps={lastResult?.stepValidation || []}
              currentStep={(progress as any)?.currentStep || 1}
            />
          </div>
        </div>
      </div>

      {/* Floating Help Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="w-14 h-14 rounded-full bg-edu-blue hover:bg-blue-700 text-white shadow-lg hover:scale-105 transition-all"
          data-testid="button-help"
        >
          <HelpCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
