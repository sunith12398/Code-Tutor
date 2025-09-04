
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams } from 'next/navigation';
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Maximize, Send, Code, Play, CodeXml, Loader2, Minimize, XCircle, Copy } from "lucide-react";
import { MonacoEditor, MonacoEditorRef } from "@/components/monaco-editor";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { askTheTutor } from "@/ai/flows/ask-the-tutor";
import { AskTutorForm } from "@/components/ask-tutor-form";

const languages = [
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "rust", label: "Rust" },
];

const defaultCode = {
    cpp: `// Welcome to the C++ Variables challenge!
// Declare an integer variable 'myNumber' and assign it the value 42.
// Then, print it to the console.

#include <iostream>

int main() {
    // Your code here
    int myNumber = 42;
    std::cout << myNumber;
    return 0;
}`,
    c: `// Welcome to the C Hello World challenge!
// Print "Hello, World!" to the console.

#include <stdio.h>

int main() {
    // Your code here
    printf("Hello, World!");
    return 0;
}`,
    python: `# Welcome to the Python Hello World challenge!
# Print "Hello, World!" to the console.

# Your code here
print("Hello, World!")
`,
    java: `// Welcome to the Java Hello World challenge!
// Print "Hello, World!" to the console.

class Main {
    public static void main(String[] args) {
        // Your code here
        System.out.println("Hello, World!");
    }
}
`,
    rust: `// Welcome to the Rust Hello World challenge!
// Print "Hello, World!" to the console.

fn main() {
    // Your code here
    println!("Hello, World!");
}
`,
}

const defaultOutput = {
    cpp: "42",
    c: "Hello, World!",
    python: "Hello, World!",
    java: "Hello, World!",
    rust: "Hello, World!",
}

type LanguageKey = keyof typeof defaultCode;

function CodingPageContent() {
  const searchParams = useSearchParams();
  const initialLanguage = searchParams.get('lang') as LanguageKey | null;
  const initialCode = searchParams.get('code');

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>(initialLanguage || "cpp");
  const [code, setCode] = useState(initialCode ? decodeURIComponent(initialCode) : defaultCode[initialLanguage || "cpp"]);
  const [output, setOutput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [viewMode, setViewMode] = useState<'editor' | 'output'>('editor');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiGeneratedCode, setAiGeneratedCode] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiPanelWidth, setAiPanelWidth] = useState(33); // Initial width in percentage
  const isResizing = useRef(false);
  
  const { toast } = useToast();
  const editorRef = useRef<MonacoEditorRef>(null);
  const fullscreenContainerRef = useRef<HTMLDivElement>(null);
  const mainContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const langFromURL = searchParams.get('lang') as LanguageKey;
    const codeFromURL = searchParams.get('code');
    if (langFromURL && languages.some(l => l.value === langFromURL)) {
      setSelectedLanguage(langFromURL);
      setCode(codeFromURL ? decodeURIComponent(codeFromURL) : defaultCode[langFromURL]);
    }
  }, [searchParams]);

  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setCode(defaultCode[lang]);
    setOutput("");
  };

  const handleRunCode = async () => {
    setIsExecuting(true);
    setOutput('');
    setViewMode('output');

    // Simulate execution
    setTimeout(() => {
        const trimmedCode = code.trim();
        const trimmedDefaultCode = defaultCode[selectedLanguage].trim();
        
        let isDefault = false;
        for (const key in defaultCode) {
            if (defaultCode[key as LanguageKey].trim() === trimmedCode) {
                isDefault = true;
                setOutput(defaultOutput[key as LanguageKey]);
                break;
            }
        }
        
        if (!isDefault) {
             setOutput(`Code execution is simulated for default examples only.\nRunning custom code is not supported in this environment.`);
        }

        setIsExecuting(false);
    }, 500);
  };
  
  const handleToggleFullscreen = () => {
    const elem = fullscreenContainerRef.current;
    if (!elem) return;

    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleCopyCode = () => {
    if (editorRef.current) {
        editorRef.current.trigger('copy');
        toast({ title: "Code copied to clipboard." });
    }
  }

  const handleAskAi = async () => {
    if (!aiQuestion.trim()) return;
    setIsLoadingAi(true);
    setAiResponse("");
    setAiGeneratedCode(null);
    try {
        const questionToAsk = aiQuestion;
        setAiQuestion(""); // Clear the input immediately

        const response = await askTheTutor({ question: questionToAsk, language: selectedLanguage });
        setAiResponse(response.answer);

        const codeBlockRegex = /```[\s\S]*?```/g;
        const matches = response.answer.match(codeBlockRegex);
        if (matches) {
            const firstCodeBlock = matches[0];
            const codeInside = firstCodeBlock.replace(/```[a-z]*\n/,'').replace(/\n```/,'');
            setAiGeneratedCode(codeInside);
        }
    } catch (error) {
        console.error("AI Error:", error);
        toast({
            title: "AI Error",
            description: "Could not get a response from the AI tutor. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsLoadingAi(false);
    }
  };

  const handleLoadCode = () => {
    if(aiGeneratedCode) {
        setCode(aiGeneratedCode);
        toast({ title: "Code loaded into editor." });
    }
  }

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const startResizing = useCallback((e: React.MouseEvent) => {
    isResizing.current = true;
    e.preventDefault();
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  const stopResizing = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizing.current && mainContainerRef.current) {
      const containerRect = mainContainerRef.current.getBoundingClientRect();
      const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      const minWidth = 20; // 20%
      const maxWidth = 50; // 50%
      if (newWidth > minWidth && newWidth < maxWidth) {
        setAiPanelWidth(newWidth);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);


  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <div ref={mainContainerRef} className="flex-1 flex gap-4 p-4 overflow-hidden">
          {/* AI Tutor */}
          <div style={{ width: `${aiPanelWidth}%` }} className="flex flex-col h-full min-w-[280px]">
              <AskTutorForm 
                aiQuestion={aiQuestion}
                setAiQuestion={setAiQuestion}
                aiResponse={aiResponse}
                isLoadingAi={isLoadingAi}
                handleAskAi={handleAskAi}
                aiGeneratedCode={aiGeneratedCode}
                handleLoadCode={handleLoadCode}
              />
          </div>
          
          <div
            className="w-2 cursor-col-resize flex items-center justify-center group relative"
            onMouseDown={startResizing}
          >
             <div className={cn(
               "w-0.5 h-full bg-border group-hover:bg-primary transition-colors",
               isResizing.current && "bg-primary"
             )} />
          </div>

          {/* Coding Environment */}
          <div className="flex flex-col h-full flex-1" ref={fullscreenContainerRef}>
            <Card className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg">
              <div className="flex-1 relative flex flex-col" style={{minHeight: 0}}>
                <div className="bg-[#1e1e1e] p-2 flex justify-between items-center text-white rounded-t-lg">
                      <div className="flex items-center gap-2">
                         <div className="flex items-center gap-2 p-1 bg-[#2d2d2d] rounded-md">
                            <Button variant={viewMode === 'editor' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('editor')} className={cn("text-white h-7 px-3 text-xs", viewMode === 'editor' ? 'bg-white/10' : 'hover:bg-white/10')}>
                                <Code className="mr-2 h-4 w-4"/> Editor
                            </Button>
                            <Button variant={viewMode === 'output' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('output')} className={cn("text-white h-7 px-3 text-xs", viewMode === 'output' ? 'bg-white/10' : 'hover:bg-white/10')}>
                                <Play className="mr-2 h-4 w-4"/> Output
                            </Button>
                          </div>
                      </div>

                      <div className="flex items-center gap-2">
                          <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} value={selectedLanguage}>
                            <SelectTrigger className="w-32 h-8 bg-[#2d2d2d] border-[#2d2d2d] text-white focus:ring-white/50 text-xs">
                                <SelectValue placeholder="Language" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1e1e1e] text-white border-gray-700">
                                {languages.map((lang) => (
                                <SelectItem key={lang.value} value={lang.value} className="focus:bg-white/10 focus:text-white">
                                    {lang.label}
                                </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-8 w-8" onClick={handleCopyCode}>
                                    <Copy className="h-4 w-4" />
                                  </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Copy Code</p>
                              </TooltipContent>
                          </Tooltip>
                           <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="secondary" size="sm" className="bg-green-500 text-white hover:bg-green-600 h-8 px-3" onClick={handleRunCode} disabled={isExecuting}>
                                    {isExecuting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                                    Run
                                  </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Run Code</p>
                              </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={handleToggleFullscreen}>
                                    {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                                  </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</p>
                              </TooltipContent>
                          </Tooltip>
                      </div>
                </div>
                <div className="flex-1 relative flex flex-col h-full rounded-b-lg overflow-hidden">
                  {viewMode === 'editor' ? (
                      <div className="flex-grow relative h-full">
                          <MonacoEditor 
                              ref={editorRef}
                              language={selectedLanguage}
                              value={code}
                              onChange={(value) => setCode(value || "")}
                              options={{ 
                                theme: 'vs-dark', 
                                minimap: { enabled: false } 
                              }}
                          />
                      </div>
                  ) : (
                    <div className="h-full flex flex-col bg-[#1e1e1e] text-white">
                        <div className="p-2 border-b border-gray-700 flex justify-between items-center">
                            <h3 className="text-sm font-semibold">Output</h3>
                             <Button variant="ghost" size="sm" onClick={() => setOutput("")} className="text-white hover:bg-white/10">
                                <XCircle className="mr-2 h-4 w-4" /> Clear
                             </Button>
                        </div>
                        <div className="flex-1 p-4 font-mono text-sm overflow-auto">
                          {isExecuting ? (
                             <div className="flex items-center gap-2">
                               <Loader2 className="h-4 w-4 animate-spin" />
                               <span>Executing...</span>
                             </div>
                          ) : output ? <pre>{output}</pre> : <span className="text-gray-500">Click "Run" to see the output.</span>}
                        </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

// Wrap the component in Suspense to handle client-side rendering with searchParams
import { Suspense } from 'react';

export default function CodingPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CodingPageContent />
        </Suspense>
    );
}
