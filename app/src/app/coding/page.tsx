
"use client";

import { useState, useRef, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Maximize, Loader2, Minimize, Copy, Code } from "lucide-react";
import type { editor } from 'monaco-editor';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { askTheTutor } from "@/ai/flows/ask-the-tutor";
import { AskTutorForm, type Message } from "@/components/ask-tutor-form";

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center text-white">Loading Editor...</div>
});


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

type LanguageKey = keyof typeof defaultCode;

function CodingPageContent() {
  const searchParams = useSearchParams();
  const initialLanguage = searchParams.get('lang') as LanguageKey | null;
  const initialCode = searchParams.get('code');

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>(initialLanguage || "cpp");
  const [code, setCode] = useState(initialCode ? decodeURIComponent(initialCode) : defaultCode[initialLanguage || "cpp"]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Ask me a question about your code or a general programming concept." }
  ]);
  const [aiGeneratedCode, setAiGeneratedCode] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiPanelWidth, setAiPanelWidth] = useState(33); // Initial width in percentage
  const isResizingHorizontally = useRef(false);
  
  const { toast } = useToast();
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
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
        const editor = editorRef.current;
        editor.focus();
        const model = editor.getModel();
        const selection = editor.getSelection();
        if ((!selection || selection.isEmpty()) && model) {
          editor.setSelection(model.getFullModelRange());
        }
        editor.trigger('source', 'editor.action.clipboardCopyAction');
        toast({ title: "Code copied to clipboard." });
    }
  }

  const handleAskAi = async (question: string) => {
    if (!question.trim()) return;
    setIsLoadingAi(true);
    setAiGeneratedCode(null);

    const newMessages: Message[] = [...messages, { role: 'user', content: question }];
    setMessages(newMessages);

    try {
        const response = await askTheTutor({ question, language: selectedLanguage, code });
        setMessages([...newMessages, { role: 'model', content: response.answer }]);

        const codeBlockRegex = /```[\s\S]*?```/g;
        const matches = response.answer.match(codeBlockRegex);
        if (matches) {
            const firstCodeBlock = matches[0];
            const codeInside = firstCodeBlock.replace(/```[a-z]*\n/,'').replace(/\n```/,'');
            setAiGeneratedCode(codeInside);
        }
    } catch (error) {
        console.error("AI Error:", error);
        setMessages([...newMessages, { role: 'model', content: "Sorry, I encountered an error. Please try again." }]);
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
  
  const handleEditorDidMount = (editorInstance: editor.IStandaloneCodeEditor) => {
    editorRef.current = editorInstance;
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const startResizingHorizontal = useCallback((e: React.MouseEvent) => {
    isResizingHorizontally.current = true;
    e.preventDefault();
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, []);

  const stopResizing = useCallback(() => {
    isResizingHorizontally.current = false;
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizingHorizontally.current && mainContainerRef.current) {
      const containerRect = mainContainerRef.current.getBoundingClientRect();
      const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      const minWidth = 25; // %
      const maxWidth = 60; // %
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
          <div style={{ width: `${aiPanelWidth}%` }} className="flex flex-col h-full min-w-[320px]">
              <AskTutorForm 
                messages={messages}
                isLoadingAi={isLoadingAi}
                handleAskAi={handleAskAi}
                aiGeneratedCode={aiGeneratedCode}
                handleLoadCode={handleLoadCode}
              />
          </div>
          
          <div
            className="w-2 cursor-col-resize flex items-center justify-center group relative -ml-2 -mr-2"
            onMouseDown={startResizingHorizontal}
          >
             <div className={cn(
               "w-0.5 h-full bg-border group-hover:bg-primary transition-colors",
               isResizingHorizontally.current && "bg-primary"
             )} />
          </div>

          {/* Coding Environment */}
          <div className="flex flex-col h-full flex-1" ref={fullscreenContainerRef}>
            <Card className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg">
                <div className="bg-[#1e1e1e] p-2 flex justify-between items-center text-white rounded-t-lg border-b border-gray-700">
                    <div className="flex items-center gap-1">
                        <Button 
                            variant='secondary'
                            size="sm"
                            className="h-8 text-xs px-3 bg-white/10 text-white"
                        >
                            <Code className="mr-2 h-4 w-4" />
                            Editor
                        </Button>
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
              <div className="flex-1 relative" style={{minHeight: 0}}>
                  <Editor
                      language={selectedLanguage}
                      value={code}
                      onChange={(value) => setCode(value || "")}
                      onMount={handleEditorDidMount}
                      options={{ 
                        theme: 'vs-dark', 
                        minimap: { enabled: false } 
                      }}
                  />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}


export default function CodingPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading...</div>}>
            <CodingPageContent />
        </Suspense>
    );
}
