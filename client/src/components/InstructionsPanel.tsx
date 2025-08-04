import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Target, Lightbulb } from "lucide-react";

export default function InstructionsPanel() {
  const requirements = [
    {
      title: "Class Attributes",
      items: [
        "String name",
        "int age", 
        "String course"
      ]
    },
    {
      title: "Method",
      items: ["displayInfo() method"]
    },
    {
      title: "Main Method",
      items: ["Create object, assign values, call displayInfo()"]
    }
  ];

  return (
    <Card className="sticky top-6" data-testid="instructions-panel">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ClipboardList className="w-5 h-5 text-edu-blue" />
          <span>Lab Instructions</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-blue-900 mb-2 flex items-center">
            📝 Your Task
          </h3>
          <p className="text-sm text-blue-800">
            Create a Java class named <code className="bg-blue-100 px-1 rounded">Student</code> with Object-Oriented Programming principles.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Requirements:</h3>
          
          {requirements.map((req, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
              <div className="text-sm text-gray-700">
                <p><strong>{req.title}:</strong></p>
                <ul className="ml-4 mt-1 space-y-1">
                  {req.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <code className="bg-gray-100 px-1 rounded text-xs">{item}</code>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-medium text-green-900 mb-2 flex items-center">
            <Target className="w-4 h-4 mr-1" />
            Expected Output
          </h3>
          <div className="bg-green-100 rounded p-3 font-mono text-sm text-green-800" data-testid="expected-output">
            <div>Student Name: Jastine Gatdula</div>
            <div>Age: 24</div>
            <div>Course: BSIT</div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h3 className="font-medium text-amber-900 mb-2 flex items-center">
            <Lightbulb className="w-4 h-4 mr-1" />
            Helpful Tips
          </h3>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• Start with the class declaration</li>
            <li>• Remember to make attributes private for encapsulation</li>
            <li>• Use <code className="bg-amber-100 px-1 rounded">System.out.println()</code> for output</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
