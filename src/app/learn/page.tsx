
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const languages = [
  {
    name: "C",
    slug: "c",
    description: "Low-Level Programming Language",
    totalTopics: 10,
    completedTopics: 4,
  },
  {
    name: "Python",
    slug: "python",
    description: "High-level, versatile language",
    totalTopics: 15,
    completedTopics: 12,
  },
  {
    name: "C++",
    slug: "cpp",
    description: "Object-oriented C extension",
    totalTopics: 12,
    completedTopics: 3,
  },
  {
    name: "Ruby",
    slug: "ruby",
    description: "Dynamic, elegant language",
    totalTopics: 8,
    completedTopics: 8,
  },
  {
    name: "Rust",
    slug: "rust",
    description: "Systems programming language",
    totalTopics: 18,
    completedTopics: 7,
  },
];

export default function LearnPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const lastSelected = localStorage.getItem('selectedLanguage');
    if (lastSelected) {
      setSelectedLanguage(lastSelected);
    }
  }, []);

  const handleSelectLanguage = (langName: string) => {
    const newSelectedLanguage = langName === selectedLanguage ? null : langName;
    setSelectedLanguage(newSelectedLanguage);
    if (newSelectedLanguage) {
      localStorage.setItem('selectedLanguage', newSelectedLanguage);
    } else {
      localStorage.removeItem('selectedLanguage');
    }
  };

  const isLanguageSelected = (langName: string) => isClient && selectedLanguage === langName;


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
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
                className="block"
             >
                <Card
                className={cn(
                    "h-full flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer",
                    isLanguageSelected(lang.name) && "shadow-2xl -translate-y-2 ring-2 ring-primary"
                )}
                >
                <CardHeader>
                    <CardTitle className="text-2xl font-semibold text-foreground">{lang.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                    <CardDescription className="text-base">{lang.description}</CardDescription>
                    {isLanguageSelected(lang.name) && (
                    <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between text-sm mb-2">
                            <p className="text-muted-foreground font-medium">Progress</p>
                            <p className="font-semibold">{lang.completedTopics} / {lang.totalTopics}</p>
                        </div>
                        <Progress value={(lang.completedTopics / lang.totalTopics) * 100} className="h-2" />
                        {lang.completedTopics === lang.totalTopics && (
                            <div className="flex items-center text-primary mt-2 text-sm font-medium">
                                <CheckCircle className="w-4 h-4 mr-1.5" />
                                Completed
                            </div>
                        )}
                    </div>
                    )}
                </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
