"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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

export default function Home() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center text-center">
          <Image
            src="https://picsum.photos/1600/900?grayscale"
            alt="Abstract background representing technology and learning"
            fill
            className="object-cover"
            priority
            data-ai-hint="abstract technology"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 p-4 text-white max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
              Master C Programming, The Modern Way.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8">
              Interactive lessons, AI-powered tools, and a community to help you succeed.
            </p>
            {quote && (
              <p className="text-md md:text-lg italic text-gray-300 mb-10">
                &ldquo;{quote}&rdquo;
              </p>
            )}
            <Link href="/learn">
              <Button size="lg" className="text-lg py-7 px-10">
                Start Learning Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
           <div className="max-w-4xl mx-auto text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Powerful Tools at Your Fingertips
              </h2>
              <p className="text-muted-foreground text-lg">Get unstuck and accelerate your learning with our AI-powered assistants.</p>
           </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold">Ask the Tutor</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Have a specific question about C programming? Get instant help from our AI tutor.
                </CardDescription>
                <div className="pt-6">
                  <AskTutorForm />
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold">Continue Learning</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <CardDescription>
                  Jump back into your last lesson and keep making progress on your C programming journey.
                </CardDescription>
                <div className="pt-6">
                  <Link href="/learn" className="w-full">
                     <Button className="w-full">
                       Go to Lessons
                       <ArrowRight className="ml-2 h-5 w-5" />
                     </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
