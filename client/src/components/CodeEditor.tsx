import { useRef, useEffect } from "react";
import * as monaco from "monaco-editor";
import { cn } from "@/lib/utils";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  className?: string;
  readOnly?: boolean;
}

export default function CodeEditor({
  value,
  onChange,
  language = "java",
  className,
  readOnly = false,
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Configure Monaco environment to disable web workers for simplicity
    if (typeof window !== 'undefined') {
      (window as any).MonacoEnvironment = {
        getWorker: function (moduleId: string, label: string) {
          return undefined; // Disable web workers to avoid errors
        }
      };
    }

    // Configure Java language features
    monaco.languages.setLanguageConfiguration("java", {
      comments: {
        lineComment: "//",
        blockComment: ["/*", "*/"],
      },
      brackets: [
        ["{", "}"],
        ["[", "]"],
        ["(", ")"],
      ],
      autoClosingPairs: [
        { open: "{", close: "}" },
        { open: "[", close: "]" },
        { open: "(", close: ")" },
        { open: '"', close: '"' },
        { open: "'", close: "'" },
      ],
      surroundingPairs: [
        { open: "{", close: "}" },
        { open: "[", close: "]" },
        { open: "(", close: ")" },
        { open: '"', close: '"' },
        { open: "'", close: "'" },
      ],
    });

    // Create the editor
    const editor = monaco.editor.create(containerRef.current, {
      value,
      language,
      theme: "vs",
      fontSize: 14,
      lineNumbers: "on",
      roundedSelection: false,
      scrollBeyondLastLine: false,
      readOnly,
      minimap: { enabled: false },
      folding: true,
      lineDecorationsWidth: 0,
      lineNumbersMinChars: 3,
      renderLineHighlight: "line",
      contextmenu: true,
      automaticLayout: true,
      tabSize: 4,
      insertSpaces: true,
      wordWrap: "on",
      glyphMargin: false,
    });

    editorRef.current = editor;

    // Set up change listener
    const disposable = editor.onDidChangeModelContent(() => {
      const newValue = editor.getValue();
      onChange(newValue);
    });

    return () => {
      disposable.dispose();
      editor.dispose();
    };
  }, []);

  // Update editor value when prop changes
  useEffect(() => {
    if (editorRef.current && editorRef.current.getValue() !== value) {
      editorRef.current.setValue(value);
    }
  }, [value]);

  return (
    <div className={cn("relative", className)}>
      <div
        ref={containerRef}
        className="w-full h-96 border border-gray-200 rounded-lg overflow-hidden"
        data-testid="code-editor"
      />
    </div>
  );
}
