
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Maximize, Send, Settings, Code, Eye, Menu, Copy, Check, Play, ChevronDown, Bot, CodeXml, Loader2, Home, Book, Puzzle, Clipboard, ClipboardCopy, ClipboardPaste, XCircle, Edit, Scissors, Files, EyeOff, BookOpen, Minimize } from "lucide-react";
import { MonacoEditor, MonacoEditorRef } from "@/components/monaco-editor";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { askTheTutor, AskTheTutorInput } from "@/ai/flows/ask-the-tutor";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";


const languages = [
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "python", label: "Python" },
  { value: "ruby", label: "Ruby" },
  { value: "rust", label: "Rust" },
];

const topics = {
    cpp: ["Variables", "Functions", "Classes", "Pointers", "Inheritance", "Polymorphism", "Templates", "STL Containers", "Exception Handling"],
    c: ["Variables & Data Types", "Operators", "Control Flow", "Functions", "Arrays & Strings", "Pointers", "Structs", "File I/O", "Dynamic Memory Allocation", "Macros"],
    python: ["Variables & Types", "Lists", "Dictionaries", "Functions", "Classes", "Modules", "File I/O", "Exceptions", "Decorators", "Generators", "Asyncio"],
    ruby: ["Variables & Constants", "Methods", "Classes & Objects", "Blocks", "Modules & Mixins", "Enumerable", "Hashes", "Gems", "Metaprogramming"],
    rust: ["Variables & Mutability", "Data Types", "Functions", "Ownership", "Structs", "Enums & Pattern Matching", "Traits", "Lifetimes", "Error Handling", "Generics"],
}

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
    ruby: `# Welcome to the Ruby Hello World challenge!
# Print "Hello, World!" to the console.

# Your code here
puts "Hello, World!"
`,
    rust: `// Welcome to the Rust Hello World challenge!
// Print "Hello, World!" to the console.

fn main() {
    // Your code here
    println!("Hello, World!");
}
`,
}

const expectedOutput: { [key in LanguageKey]: { code: string, output: string } } = {
    cpp: { code: defaultCode.cpp, output: "42" },
    c: { code: defaultCode.c, output: "Hello, World!" },
    python: { code: defaultCode.python, output: "Hello, World!" },
    ruby: { code: defaultCode.ruby, output: "Hello, World!" },
    rust: { code: defaultCode.rust, output: "Hello, World!" },
}

type LanguageKey = keyof typeof topics;

export default function CodingPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("cpp");
  const [code, setCode] = useState(defaultCode.cpp);
  const [output, setOutput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiQuestion, setAiQuestion] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiGeneratedCode, setAiGeneratedCode] = useState("");
  const [showMinimap, setShowMinimap] = useState(false);
  const [viewMode, setViewMode] = useState<'editor' | 'output'>('editor');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { toast } = useToast();
  const editorRef = useRef<MonacoEditorRef>(null);
  const fullscreenContainerRef = useRef<HTMLDivElement>(null);


  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setCode(defaultCode[lang]);
    setOutput("");
  };

  const handleRunCode = () => {
      const trimmedOutput = expectedOutput[selectedLanguage]?.output.trim();
      
      // A simple check to see if the user's code produces the expected output.
      // This is a simulation and not a real code execution environment.
      if (code.includes(trimmedOutput)) {
          setOutput(`> ${trimmedOutput}`);
      } else {
          setOutput("> Output for custom code is not supported yet.\n> Try running the default example.");
      }
      setViewMode('output');
  };

  const handleAskAi = async () => {
    if (!aiQuestion.trim()) return;
    setIsLoadingAi(true);
    setAiResponse("");
    setAiGeneratedCode("");

    try {
        const selectedLangLabel = languages.find(l => l.value === selectedLanguage)?.label || 'the selected language';
        const result = await askTheTutor({ question: aiQuestion, language: selectedLangLabel });
        setAiResponse(result.answer);

        // Simple regex to extract code blocks from markdown
        const codeBlockRegex = /```[\w]*\n([\s\S]*?)\n```/g;
        const matches = [...result.answer.matchAll(codeBlockRegex)];
        if (matches.length > 0) {
            const extractedCode = matches.map(match => match[1]).join('\n');
            setAiGeneratedCode(extractedCode);
        }

    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "AI Error",
            description: "There was an error getting a response from the AI.",
        });
    } finally {
        setIsLoadingAi(false);
    }
  }

  const handleLoadFromAI = () => {
      if (aiGeneratedCode) {
          setCode(aiGeneratedCode);
          toast({ title: "Code loaded from AI response." });
      }
  }

  const handleEditorAction = async (action: 'cut' | 'copy' | 'paste') => {
    if (action === 'paste') {
        const newCode = await editorRef.current?.trigger(action);
        if (typeof newCode === 'string') {
            setCode(newCode);
        }
    } else {
        editorRef.current?.trigger(action);
    }
  };
  
  const handleToggleFullscreen = () => {
    const elem = fullscreenContainerRef.current;
    if (!elem) return;

    if (!document.fullscreenElement) {
      elem.requestFullscreen().then(() => setIsFullscreen(true)).catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 p-4 overflow-hidden">
          {/* Left Column: AI Tutor */}
          <div className="flex flex-col h-full md:col-span-3">
            <Card className="flex-1 flex flex-col h-full overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-6 w-6" /> Ask Anything
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-4 overflow-auto">
                  <div className="flex-1 space-y-4 pr-2 overflow-y-auto">
                      {isLoadingAi && !aiResponse && (
                         <div className="p-3 bg-muted rounded-lg text-sm">
                           <div className="flex items-center gap-2 mb-2 font-semibold">
                               <Bot className="h-5 w-5" /> AI is thinking...
                            </div>
                            <div className="space-y-2">
                                <div className="h-3 bg-muted-foreground/20 rounded w-5/6 animate-pulse"></div>
                                <div className="h-3 bg-muted-foreground/20 rounded w-full animate-pulse"></div>
                                <div className="h-3 bg-muted-foreground/20 rounded w-3/4 animate-pulse"></div>
                            </div>
                         </div>
                      )}
                      {aiResponse && (
                          <div className="p-3 bg-muted rounded-lg text-sm">
                            <div className="flex items-center gap-2 mb-2 font-semibold">
                               <Bot className="h-5 w-5" /> AI Response
                            </div>
                            <p className="whitespace-pre-wrap">{aiResponse}</p>
                            {aiGeneratedCode && (
                                <Button variant="outline" size="sm" className="mt-2" onClick={handleLoadFromAI}>
                                    <CodeXml className="mr-2 h-4 w-4" />
                                    Load Code
                                </Button>
                            )}
                          </div>
                      )}
                  </div>
                  <div className="relative mt-auto">
                  <Textarea
                      placeholder="Ask the AI a question..."
                      className="pr-12 h-12"
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleAskAi();
                          }
                      }}
                      disabled={isLoadingAi}
                  />
                  <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={handleAskAi} disabled={isLoadingAi}>
                      {isLoadingAi ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                  </Button>
                  </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Coding Environment */}
          <div className="flex flex-col h-full md:col-span-9" ref={fullscreenContainerRef}>
            <Card className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg">
              <div className="flex-1 relative flex flex-col" style={{minHeight: 0}}>
                <div className="bg-[#1e1e1e] p-2 flex justify-between items-center text-white rounded-t-lg">
                      <div className="flex items-center gap-1">
                          <DropdownMenu>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Menu className="h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>File</p>
                              </TooltipContent>
                            </Tooltip>
                             <DropdownMenuContent className="w-48">
                                <DropdownMenuItem asChild>
                                  <Link href="/"><Home className="mr-2 h-4 w-4" /><span>Home</span></Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                  <Link href="/learn"><Book className="mr-2 h-4 w-4" /><span>Learn/Practice</span></Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                  <Link href="/quiz"><Puzzle className="mr-2 h-4 w-4" /><span>Quiz</span></Link>
                                </DropdownMenuItem>
                             </DropdownMenuContent>
                          </DropdownMenu>

                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => handleEditorAction('cut')}><Scissors className="h-4 w-4" /></Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Cut</p></TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => handleEditorAction('copy')}><Files className="h-4 w-4" /></Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Copy</p></TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => handleEditorAction('paste')}><ClipboardPaste className="h-4 w-4" /></Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Paste</p></TooltipContent>
                          </Tooltip>
                          
                          <DropdownMenu>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Eye className="h-4 w-4" /></Button>
                                </DropdownMenuTrigger>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View</p>
                              </TooltipContent>
                            </Tooltip>
                             <DropdownMenuContent className="w-48">
                                <DropdownMenuCheckboxItem checked={showMinimap} onCheckedChange={setShowMinimap}>
                                  <BookOpen className="mr-2 h-4 w-4" /><span>Code Overview</span>
                                </DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem checked={viewMode === 'output'} onCheckedChange={(checked) => setViewMode(checked ? 'output' : 'editor')}>
                                  <Eye className="mr-2 h-4 w-4" /><span>Preview Output</span>
                                </DropdownMenuCheckboxItem>
                             </DropdownMenuContent>
                          </DropdownMenu>
                      </div>
                      <div className="flex items-center gap-2">
                          <Button variant={viewMode === 'editor' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('editor')} className={cn("text-white", viewMode === 'editor' ? 'bg-white/20' : 'hover:bg-white/10')}>
                              <Code className="mr-2 h-4 w-4"/> Editor
                          </Button>
                          <Button variant={viewMode === 'output' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('output')} className={cn("text-white", viewMode === 'output' ? 'bg-white/20' : 'hover:bg-white/10')}>
                              <Play className="mr-2 h-4 w-4"/> Output
                          </Button>
                          <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} defaultValue={selectedLanguage}>
                            <SelectTrigger className="w-32 bg-[#3c3c3c] border-[#3c3c3c] text-white focus:ring-white/50">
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
                                  <Button variant="secondary" size="sm" className="bg-green-500 text-white hover:bg-green-600" onClick={handleRunCode}>
                                    <Play className="mr-2 h-4 w-4" /> Run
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
                                minimap: { enabled: showMinimap } 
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
                          {output ? <pre>{output}</pre> : <span className="text-gray-500">Click "Run" to see the output.</span>}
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
