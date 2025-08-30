
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Maximize, Send, Settings, Code, Eye, Menu, Copy, Check } from "lucide-react";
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

type LanguageKey = keyof typeof topics;

export default function CodingPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("cpp");
  const [selectedTopic, setSelectedTopic] = useState(topics["cpp"][0]);
  const [code, setCode] = useState(`// Welcome to the C++ Variables challenge!
// Declare an integer variable 'myNumber' and assign it the value 42.
// Then, print it to the console.

#include <iostream>

int main() {
    // Your code here
    
    return 0;
}`);

  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setSelectedTopic(topics[lang][0]);
    // You might want to update the default code snippet here as well
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code).then(() => {
        // You could show a toast notification here
        console.log("Code copied!");
    });
  }


  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 overflow-hidden">
          {/* Left Column: AI Tutor */}
          <div className="flex flex-col h-full md:col-span-1 lg:col-span-1">
            <Card className="flex-1 flex flex-col h-full">
              <CardHeader>
                <CardTitle>Ask Anything</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-4">
                  <div className="flex-1">
                      {/* Chat history would go here */}
                  </div>
                  <div className="relative">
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
                <div className="flex-1 relative">
                      <MonacoEditor 
                          language={selectedLanguage === "cpp" ? "cpp" : "javascript"}
                          value={code}
                          onChange={(value) => setCode(value || "")}
                          options={{ theme: 'vs-dark', minimap: { enabled: false } }}
                      />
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
