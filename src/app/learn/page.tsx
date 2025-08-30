
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const languages = [
  {
    name: "C",
    slug: "c",
    description: "Low-Level Programming Language",
  },
  {
    name: "Python",
    slug: "python",
    description: "High-level, versatile language",
  },
  {
    name: "C++",
    slug: "cpp",
    description: "Object-oriented C extension",
  },
  {
    name: "Ruby",
    slug: "ruby",
    description: "Dynamic, elegant language",
  },
  {
    name: "Rust",
    slug: "rust",
    description: "Systems programming language",
  },
];

const topicsByLanguage = {
    c: {
        name: "C",
        topics: [
            { name: "Hello World", completed: true },
            { name: "Variables & Data Types", completed: true },
            { name: "Operators", completed: true },
            { name: "Control Flow", completed: false },
            { name: "Functions", completed: false },
            { name: "Arrays & Strings", completed: false },
            { name: "Pointers", completed: false },
            { name: "Structs", completed: false },
            { name: "File I/O", completed: false },
            { name: "Dynamic Memory Allocation", completed: false },
        ]
    },
    python: {
        name: "Python",
        topics: [
            { name: "Variables & Types", completed: true },
            { name: "Lists", completed: true },
            { name: "Dictionaries", completed: true },
            { name: "Functions", completed: false },
            { name: "Classes", completed: false },
            { name: "Modules", completed: false },
            { name: "File I/O", completed: false },
            { name: "Exceptions", completed: false },
            { name: "Decorators", completed: false },
            { name: "Generators", completed: false },
        ]
    },
    cpp: {
        name: "C++",
        topics: [
            { name: "Variables", completed: true },
            { name: "Functions", completed: true },
            { name: "Classes", completed: true },
            { name: "Pointers", completed: false },
            { name: "Inheritance", completed: false },
            { name: "Polymorphism", completed: false },
            { name: "Templates", completed: false },
            { name: "STL Containers", completed: false },
            { name: "Exception Handling", completed: false },
        ]
    },
    ruby: {
        name: "Ruby",
        topics: [
            { name: "Variables & Constants", completed: true },
            { name: "Methods", completed: true },
            { name: "Classes & Objects", completed: false },
            { name: "Blocks", completed: false },
            { name: "Modules & Mixins", completed: false },
            { name: "Enumerable", completed: false },
            { name: "Hashes", completed: false },
            { name: "Gems", completed: false },
        ]
    },
    rust: {
        name: "Rust",
        topics: [
            { name: "Variables & Mutability", completed: true },
            { name: "Data Types", completed: true },
            { name: "Functions", completed: false },
            { name: "Ownership", completed: false },
            { name: "Structs", completed: false },
            { name: "Enums & Pattern Matching", completed: false },
            { name: "Traits", completed: false },
            { name: "Lifetimes", completed: false },
            { name: "Error Handling", completed: false },
        ]
    }
}
type LanguageKey = keyof typeof topicsByLanguage;

function LanguageProgress({ langKey, langData }: { langKey: LanguageKey, langData: typeof topicsByLanguage[LanguageKey] }) {
    return (
        <AccordionItem value={langKey} key={langKey}>
            <AccordionTrigger className="text-base font-semibold px-2 hover:no-underline">
                {langData.name}
            </AccordionTrigger>
            <AccordionContent className="pl-4">
                <ul className="space-y-2">
                    {langData.topics.map(topic => (
                        <li key={topic.name} className="flex items-center gap-2 text-sm text-muted-foreground">
                            {topic.completed ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                                <Circle className="w-4 h-4 text-gray-400" />
                            )}
                            <span>{topic.name}</span>
                        </li>
                    ))}
                </ul>
            </AccordionContent>
        </AccordionItem>
    );
}


export default function LearnPage() {
  const [isClient, setIsClient] = useState(false);
  const [hoveredLanguage, setHoveredLanguage] = useState<LanguageKey | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSelectLanguage = (langName: string) => {
    if (isClient) {
      localStorage.setItem('selectedLanguage', langName);
    }
  };


  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-screen bg-background">
          <Header />
          <div className="flex flex-1">
              <Sidebar variant="inset" collapsible="icon" className="md:border-r">
                <SidebarContent>
                    <Accordion type="single" collapsible className="w-full">
                       {hoveredLanguage ? (
                           <LanguageProgress langKey={hoveredLanguage} langData={topicsByLanguage[hoveredLanguage]} />
                       ) : (
                           Object.entries(topicsByLanguage).map(([key, value]) => (
                               <LanguageProgress key={key} langKey={key as LanguageKey} langData={value} />
                           ))
                       )}
                    </Accordion>
                </SidebarContent>
              </Sidebar>
              <SidebarInset>
                  <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="max-w-5xl mx-auto">
                      <div className="mb-8 flex items-center justify-between">
                        <Link href="/">
                          <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Home
                          </Button>
                        </Link>
                        <SidebarTrigger className="md:hidden" />
                      </div>
                      <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                          Select a <span className="text-primary">Language</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                          Choose a Programming Language to Start your Learning Journey
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                      {languages.map((lang) => (
                         <Link
                            href={`/learn/${lang.slug}`}
                            key={lang.name}
                            onClick={() => handleSelectLanguage(lang.name)}
                            onMouseEnter={() => setHoveredLanguage(lang.slug as LanguageKey)}
                            onMouseLeave={() => setHoveredLanguage(null)}
                            className="block group"
                         >
                            <Card
                            className="h-full flex flex-col justify-between group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                            >
                            <CardHeader>
                                <CardTitle className="text-2xl font-semibold text-foreground">{lang.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-base">{lang.description}</CardDescription>
                            </CardContent>
                            </Card>
                        </Link>
                      ))}
                    </div>
                  </main>
              </SidebarInset>
            </div>
        </div>
    </SidebarProvider>
  );
}
