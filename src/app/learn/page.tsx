
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardFooter, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageCard } from "@/components/language-card";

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
              <LanguageCard
                key={lang.slug}
                lang={lang}
                progress={languageProgress[lang.slug as keyof typeof languageProgress] || 0}
                total={totalTopicsPerLanguage}
              />
            ))}
          </div>
        </main>
      </div>
  );
}
