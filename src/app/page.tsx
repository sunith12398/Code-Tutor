"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Image as ImageIcon } from "lucide-react";
import { AskTutorForm } from "@/components/ask-tutor-form";
import { AnalyzeCodeImageForm } from "@/components/analyze-code-image-form";

const motivationalQuotes = [
  "The best way to predict the future is to invent it.",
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
        <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center text-center">
          <Image
            src="https://picsum.photos/1600/600"
            alt="Abstract technology background"
            fill
            className="object-cover"
            priority
            data-ai-hint="futuristic code"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 p-4 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Unlock Your C Programming Potential
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Your journey to mastering C starts here. Interactive lessons, AI-powered help, and more.
            </p>
            {quote && (
              <p className="text-md md:text-lg italic text-gray-300 mb-8 max-w-2xl mx-auto">
                &ldquo;{quote}&rdquo;
              </p>
            )}
            <Button size="lg" className="text-lg py-6 px-8">
              Start Learning
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
           <div className="max-w-4xl mx-auto text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What would you like to do today?
              </h2>
           </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-secondary p-3 rounded-full">
                    <Lightbulb className="w-6 h-6 text-secondary-foreground" />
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

            <Card className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-secondary p-3 rounded-full">
                    <ImageIcon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <CardTitle className="text-xl font-semibold">Analyze Code from Image</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Got some code in an image? Upload it, and the AI tutor will analyze it for you.
                </CardDescription>
                <div className="pt-6">
                  <AnalyzeCodeImageForm />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
