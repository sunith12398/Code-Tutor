
"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Maximize, Send, Settings, Code, Eye, Menu, Copy, Check, Play, ChevronDown, Bot, CodeXml } from "lucide-react";
import { MonacoEditor } from "@/components/monaco-editor";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
    
    return 0;
}`,
    c: `// Welcome to the C Hello World challenge!
// Print "Hello, World!" to the console.

#include <stdio.h>

int main() {
    // Your code here
    
    return 0;
}`,
    python: `# Welcome to the Python Hello World challenge!
# Print "Hello, World!" to the console.

# Your code here
`,
    ruby: `# Welcome to the Ruby Hello World challenge!
# Print "Hello, World!" to the console.

# Your code here
`,
    rust: `// Welcome to the Rust Hello World challenge!
// Print "Hello, World!" to the console.

fn main() {
    // Your code here
}
`,
}

type LanguageKey = keyof typeof topics;

export default function CodingPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("cpp");
  const [selectedTopic, setSelectedTopic] = useState(topics["cpp"][0]);
  const [code, setCode] = useState(defaultCode.cpp);
  const [output, setOutput] = useState("");
  const [aiResponse, setAiResponse] = useState("");


  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setSelectedTopic(topics[lang][0]);
    setCode(defaultCode[lang]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code).then(() => {
        // You could show a toast notification here
        console.log("Code copied!");
    });
  }

  const handleLoadFromAI = () => {
      // This is a placeholder. In a real app, you'd get the code from the AI state.
      const aiGeneratedCode = `// AI generated code for ${selectedLanguage} - ${selectedTopic}
#include <iostream>

int main() {
    std::cout << "Hello from AI!" << std::endl;
    return 0;
}`;
      setCode(aiGeneratedCode);
  }


  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-hidden">
          {/* Left Column: AI Tutor */}
          <div className="flex flex-col h-full md:col-span-1 lg:col-span-1">
            <Card className="flex-1 flex flex-col h-full overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-6 w-6" /> Ask Anything
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-4 overflow-auto">
                  <div className="flex-1 space-y-4">
                      {/* Chat history would go here. Example below: */}
                      {aiResponse && (
                          <div className="p-3 bg-muted rounded-lg text-sm">
                            <div className="flex items-center gap-2 mb-2 font-semibold">
                               <Bot className="h-5 w-5" /> AI Response
                            </div>
                            <p>{aiResponse}</p>
                            <Button variant="outline" size="sm" className="mt-2" onClick={handleLoadFromAI}>
                                <CodeXml className="mr-2 h-4 w-4" />
                                Load Code
                            </Button>
                          </div>
                      )}
                  </div>
                  <div className="relative mt-auto">
                  <Textarea
                      placeholder="Ask the AI a question..."
                      className="pr-12 h-12"
                  />
                  <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
                      <Send className="h-5 w-5" />
                  </Button>
                  </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Coding Environment */}
          <div className="flex flex-col h-full md:col-span-2 lg:col-span-3">
            <Card className="flex-1 flex flex-col">
              <CardHeader className="flex-row items-center justify-between border-b">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-semibold">
                    {languages.find(l => l.value === selectedLanguage)?.label} - {selectedTopic}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} defaultValue={selectedLanguage}>
                      <SelectTrigger className="w-32">
                          <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                          {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                              {lang.label}
                          </SelectItem>
                          ))}
                      </SelectContent>
                  </Select>
                  <Select onValueChange={setSelectedTopic} value={selectedTopic}>
                      <SelectTrigger className="w-32">
                          <SelectValue placeholder="Topic" />
                      </SelectTrigger>
                      <SelectContent>
                          {topics[selectedLanguage].map((topic) => (
                          <SelectItem key={topic} value={topic}>
                              {topic}
                          </SelectItem>
                          ))}
                      </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <div className="flex-1 relative flex flex-col" style={{minHeight: 0}}>
                <div className="bg-[#1e1e1e] p-2 flex justify-between items-center text-white">
                      <div className="flex items-center gap-2">
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Menu className="h-4 w-4" /></Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Menu</p>
                              </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Code className="h-4 w-4" /></Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Code View</p>
                              </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Eye className="h-4 w-4" /></Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Preview</p>
                              </TooltipContent>
                          </Tooltip>
                      </div>
                      <div className="flex items-center gap-2">
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={handleCopyCode} className="text-white hover:bg-white/10">
                                      <Copy className="h-4 w-4" />
                                  </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Copy Code</p>
                              </TooltipContent>
                          </Tooltip>
                           <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="secondary" size="sm" className="bg-green-500 text-white hover:bg-green-600">
                                    <Play className="mr-2 h-4 w-4" /> Run
                                  </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Run Code</p>
                              </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Maximize className="h-4 w-4" /></Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Fullscreen</p>
                              </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Settings className="h-4 w-4" /></Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p>Settings</p>
                              </TooltipContent>
                          </Tooltip>
                      </div>
                </div>
                <div className="flex-1 relative flex flex-col h-full">
                  <div className="flex-grow relative h-3/5">
                      <MonacoEditor 
                          language={selectedLanguage === "cpp" ? "cpp" : "javascript"}
                          value={code}
                          onChange={(value) => setCode(value || "")}
                          options={{ theme: 'vs-dark', minimap: { enabled: false } }}
                      />
                  </div>
                  <div className="h-2/5 flex flex-col bg-[#1e1e1e] text-white">
                      <div className="p-2 border-b border-gray-700">
                          <h3 className="text-sm font-semibold">Output</h3>
                      </div>
                      <div className="flex-1 p-4 font-mono text-sm overflow-auto">
                        {output ? <pre>{output}</pre> : <span className="text-gray-500">Click "Run" to see the output.</span>}
                      </div>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t flex justify-end">
                  <Button>Submit</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
