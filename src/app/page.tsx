
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, BookOpen, ArrowRight } from "lucide-react";
import { AskTutorForm } from "@/components/ask-tutor-form";

const motivationalQuotes = [
  "The best way to predict the future is to create it.",
  "Code is like humor. When you have to explain it, it’s bad.",
  "The only way to do great work is to love what you do.",
  "Talk is cheap. Show me the code.",
  "Programs must be written for people to read, and only incidentally for machines to execute.",
];

const languageSlugs: { [key: string]: string } = {
  "C": "c",
  "Python": "python",
  "C++": "cpp",
  "Ruby": "ruby",
  "Rust": "rust",
};

export default function Home() {
  const [quote, setQuote] = useState("");
  const [learningLanguage, setLearningLanguage] = useState<string | null>(null);
  const userName = "Alex";

  useEffect(() => {
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    
    // Check for the last selected language in local storage
    const lastSelected = localStorage.getItem('selectedLanguage');
    if (lastSelected) {
      setLearningLanguage(lastSelected);
    }

    // Optional: Listen for storage changes from other tabs
    const handleStorageChange = () => {
        const lastSelected = localStorage.getItem('selectedLanguage');
        setLearningLanguage(lastSelected);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const continueLearningLink = learningLanguage ? `/learn/${languageSlugs[learningLanguage]}` : "/learn";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
           <div className="max-w-4xl mx-auto text-center mb-12">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Welcome back, {userName}!
              </h1>
              <p className="text-muted-foreground text-lg">
                {quote ? `“${quote}”` : "Ready to continue your coding journey?"}
              </p>
           </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-white border p-3 rounded-full">
                    <BookOpen className="w-6 h-6 text-black" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">Continue Learning</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <CardDescription>
                  Jump back into your last lesson and keep making progress on your coding journey.
                </CardDescription>
                <div className="pt-6">
                  <Link href={continueLearningLink} className="w-full">
                     <Button className="w-full bg-black text-white hover:bg-black/80">
                       {learningLanguage ? `Continue with ${learningLanguage}` : 'Go to Lessons'}
                       <ArrowRight className="ml-2 h-5 w-5" />
                     </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-white border p-3 rounded-full">
                    <Lightbulb className="w-6 h-6 text-black" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">Ask the Tutor</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Have a specific coding question? Get instant help from our AI tutor.
                </CardDescription>
                <div className="pt-6">
                  <AskTutorForm />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
