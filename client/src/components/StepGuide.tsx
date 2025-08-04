import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ListChecks, CheckCircle, Circle, Lightbulb, ChevronDown } from "lucide-react";

interface StepGuideProps {
  steps: any[];
  currentStep: number;
}

const defaultSteps = [
  {
    stepNumber: 1,
    completed: false,
    feedback: "Create the class structure",
    hints: ["Declare your public class Student with opening and closing braces"]
  },
  {
    stepNumber: 2,
    completed: false,
    feedback: "Add private attributes",
    hints: ["Add name (String), age (int), and course (String) as private variables"]
  },
  {
    stepNumber: 3,
    completed: false,
    feedback: "Create displayInfo() method",
    hints: ["Write a public method that prints the student information"]
  },
  {
    stepNumber: 4,
    completed: false,
    feedback: "Add main() method",
    hints: ["Create object, assign values, and call displayInfo()"]
  }
];

export default function StepGuide({ steps, currentStep }: StepGuideProps) {
  const [showHint, setShowHint] = useState<number | null>(null);
  
  // Use provided steps or fall back to defaults
  const stepsToShow = steps.length > 0 ? steps : defaultSteps;

  const toggleHint = (stepNumber: number) => {
    setShowHint(showHint === stepNumber ? null : stepNumber);
  };

  return (
    <Card data-testid="step-guide">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ListChecks className="w-5 h-5 text-edu-blue" />
          <span>Step-by-Step Checklist</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {stepsToShow.map((step) => (
          <div key={step.stepNumber} className="space-y-2">
            <div className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
                step.completed 
                  ? 'bg-edu-green text-white' 
                  : 'bg-gray-200'
              }`}>
                {step.completed ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <span className="text-gray-500 text-xs font-medium">{step.stepNumber}</span>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  step.completed ? 'text-gray-900' : 'text-gray-700'
                }`}>
                  Step {step.stepNumber}: {step.feedback}
                </p>
                {step.hints && step.hints.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleHint(step.stepNumber)}
                    className="mt-1 p-0 h-auto text-edu-blue hover:text-blue-700"
                    data-testid={`button-hint-${step.stepNumber}`}
                  >
                    <Lightbulb className="w-4 h-4 mr-1" />
                    <span className="text-xs">
                      {showHint === step.stepNumber ? 'Hide hint' : 'Need a hint?'}
                    </span>
                  </Button>
                )}
              </div>
              {step.completed && (
                <Badge className="bg-green-100 text-green-800">
                  Completed
                </Badge>
              )}
            </div>
            
            {/* Hints */}
            {step.hints && step.hints.length > 0 && showHint === step.stepNumber && (
              <div className="ml-9 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2 flex items-center">
                  <Lightbulb className="w-4 h-4 mr-1" />
                  Hint
                </h4>
                <div className="space-y-2">
                  {step.hints.map((hint: string, index: number) => (
                    <div key={index} className="text-sm text-blue-800">
                      {hint.includes('class') || hint.includes('public') ? (
                        <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">
                          {hint}
                        </code>
                      ) : (
                        <p>• {hint}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* Progress Summary */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Overall Progress</span>
            <Badge variant="outline">
              {stepsToShow.filter(step => step.completed).length}/{stepsToShow.length} completed
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
