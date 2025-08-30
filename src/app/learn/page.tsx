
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
    python: {
        name: "Python",
        topics: [
            { name: "Arrays", completed: true },
            { name: "Strings", completed: true },
            { name: "Variables", completed: true },
            { name: "Linked List", completed: false },
            { name: "Tuple", completed: false },
            { name: "Class", completed: false },
            { name: "Functions", completed: false },
        ]
    },
    cpp: {
        name: "C++",
        topics: [
            { name: "Pointers", completed: true },
            { name: "Classes", completed: false },
            { name: "Inheritance", completed: false },
        ]
    },
    c: {
        name: "C",
        topics: [
            { name: "Hello World", completed: true },
            { name: "Variables", completed: true },
            { name: "Pointers", completed: false },
        ]
    },
    ruby: {
        name: "Ruby",
        topics: [
            { name: "Blocks", completed: true },
            { name: "Modules", completed: false },
        ]
    },
    rust: {
        name: "Rust",
        topics: [
            { name: "Ownership", completed: true },
            { name: "Borrowing", completed: false },
            { name: "Lifetimes", completed: false },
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
                    <Accordion type="multiple" defaultValue={hoveredLanguage ? [hoveredLanguage] : Object.keys(topicsByLanguage)} className="w-full" key={hoveredLanguage}>
                       {hoveredLanguage ? (
                            <LanguageProgress langKey={hoveredLanguage} langData={topicsByLanguage[hoveredLanguage]} />
                       ) : (
                           Object.entries(topicsByLanguage).map(([langKey, langData]) => (
                               <LanguageProgress key={langKey} langKey={langKey as LanguageKey} langData={langData} />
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
