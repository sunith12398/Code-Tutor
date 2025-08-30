
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardFooter, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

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

const languageProgress = {
  c: 4,
  python: 8,
  cpp: 2,
  ruby: 1,
  rust: 5,
};

const totalTopicsPerLanguage = 16;


export default function LearnPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSelectLanguage = (langName: string) => {
    if (isClient) {
      localStorage.setItem('selectedLanguage', langName);
    }
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <Link href="/">
                <Button variant="ghost" className="mb-4 -ml-4">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Select a <span className="text-primary">Language</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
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
                  <CardFooter>
                      <div className="w-full">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-sm text-muted-foreground font-medium">
                            {languageProgress[lang.slug as keyof typeof languageProgress] || 0} / {totalTopicsPerLanguage} topics completed
                          </p>
                          <div className="w-full bg-muted rounded-full h-2 mt-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${((languageProgress[lang.slug as keyof typeof languageProgress] || 0) / totalTopicsPerLanguage) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                  </CardFooter>
                  </Card>
              </Link>
            ))}
          </div>
        </main>
      </div>
  );
}
