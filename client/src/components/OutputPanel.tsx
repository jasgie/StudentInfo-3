import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Terminal, Trash2, CheckCircle, XCircle, Loader2 } from "lucide-react";

interface OutputPanelProps {
  output: string;
  isRunning: boolean;
  result?: any;
  onClear: () => void;
}

export default function OutputPanel({ 
  output, 
  isRunning, 
  result, 
  onClear 
}: OutputPanelProps) {
  
  return (
    <Card data-testid="output-panel">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-edu-blue" />
            <span>Output Console</span>
          </div>
          <div className="flex items-center space-x-2">
            {isRunning && (
              <div className="flex items-center space-x-2 text-edu-blue">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Running...</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-gray-400 hover:text-gray-600"
              data-testid="button-clear-output"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm min-h-32" data-testid="console-output">
          <div className="text-green-400">$ java Student</div>
          {output && (
            <div className="text-white mt-2 whitespace-pre-wrap">
              {output}
            </div>
          )}
          {!output && !isRunning && (
            <div className="text-gray-500 mt-2 italic">
              Click "Run Code" to see output here...
            </div>
          )}
          <div className="text-green-400 mt-2">
            <span className="animate-pulse">_</span>
          </div>
        </div>
        
        {/* Results */}
        {result && (
          <div className="mt-4 space-y-3">
            {/* Compilation Status */}
            <div className={`p-4 rounded-lg border ${
              result.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center space-x-2">
                {result.success ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
                <span className={`font-medium ${
                  result.success ? 'text-green-900' : 'text-red-900'
                }`}>
                  {result.success ? 'Compilation Successful!' : 'Compilation Failed'}
                </span>
                {result.compilationTime && (
                  <Badge variant="secondary" className="text-xs">
                    {result.compilationTime}ms
                  </Badge>
                )}
              </div>
            </div>

            {/* Output Validation */}
            {result.success && result.outputMatches !== undefined && (
              <div className={`p-4 rounded-lg border ${
                result.outputMatches
                  ? 'bg-green-50 border-green-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-center space-x-2">
                  {result.outputMatches ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-yellow-500" />
                  )}
                  <span className={`font-medium ${
                    result.outputMatches ? 'text-green-900' : 'text-yellow-900'
                  }`}>
                    {result.outputMatches 
                      ? 'Output matches expected result!' 
                      : 'Output does not match expected result'
                    }
                  </span>
                </div>
                {result.outputMatches && (
                  <p className="text-sm text-green-800 mt-1">
                    Excellent work! Your Student class is working perfectly. You've successfully created your first Java OOP program!
                  </p>
                )}
              </div>
            )}

            {/* Step Progress */}
            {result.completedSteps !== undefined && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-blue-900">Progress</span>
                  <Badge className="bg-blue-100 text-blue-900">
                    {result.completedSteps}/{result.totalSteps} steps completed
                  </Badge>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
