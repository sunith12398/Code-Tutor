
"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const languageData = {
  c: { name: "C" },
  python: { name: "Python" },
  cpp: { name: "C++" },
  ruby: { name: "Ruby" },
  rust: { name: "Rust" },
};

const topics = {
  beginner: [
    { title: "Hello World", description: "Your first program", slug: "hello-world" },
    { title: "Variables", description: "Store and manipulate data", slug: "variables" },
    { title: "Data Types", description: "Understanding different data types", slug: "data-types" },
    { title: "Operators", description: "Arithmetic operations", slug: "operators" },
  ],
  intermediate: [
    { title: "Functions", description: "Reusable blocks of code", slug: "functions" },
    { title: "Arrays", description: "Storing collections of data", slug: "arrays" },
    { title: "Pointers", description: "Working with memory addresses", slug: "pointers" },
    { title: "Structs", description: "Custom data types", slug: "structs" },
  ],
  advanced: [
    { title: "File I/O", description: "Reading from and writing to files", slug: "file-io" },
    { title: "Memory Management", description: "Dynamic memory allocation", slug: "memory-management" },
    { title: "Concurrency", description: "Writing multi-threaded programs", slug: "concurrency" },
    { title: "Macros", description: "Advanced preprocessor usage", slug: "macros" },
  ],
  expert: [
    { title: "Advanced Data Structures", description: "Implementing complex data structures", slug: "advanced-data-structures" },
    { title: "Networking", description: "Socket programming", slug: "networking" },
    { title: "Compiler Internals", description: "How the compiler works", slug: "compiler-internals" },
    { title: "Performance Optimization", description: "Writing highly performant code", slug: "performance-optimization" },
  ],
};

type LanguageKey = keyof typeof languageData;

export default function LanguagePage() {
  const params = useParams();
  const language = params.language as string;

  if (!languageData[language as LanguageKey]) {
    notFound();
  }

  const lang = languageData[language as LanguageKey];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Link href="/learn">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Languages
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Learn {lang.name} Programming
            </h1>
            <p className="text-muted-foreground text-lg">
              Select a topic to begin your learning journey
            </p>
          </div>

          <Tabs defaultValue="beginner" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="expert">Expert</TabsTrigger>
            </TabsList>
            <TabsContent value="beginner" className="mt-8">
              <TopicGrid title="Beginner Topics" language={language} topics={topics.beginner} />
            </TabsContent>
            <TabsContent value="intermediate" className="mt-8">
              <TopicGrid title="Intermediate Topics" language={language} topics={topics.intermediate} />
            </TabsContent>
            <TabsContent value="advanced" className="mt-8">
              <TopicGrid title="Advanced Topics" language={language} topics={topics.advanced} />
            </TabsContent>
            <TabsContent value="expert" className="mt-8">
                <TopicGrid title="Expert Topics" language={language} topics={topics.expert} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function TopicGrid({ title, language, topics }: { title: string, language: string, topics: {title: string, description: string, slug: string}[] }) {
    return (
        <div>
            <h2 className="text-2xl font-semibold text-foreground mb-6">{title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {topics.map((topic) => (
                <Link href={`/learn/${language}/${topic.slug}`} key={topic.title}>
                  <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer bg-card">
                      <CardHeader>
                          <CardTitle className="text-xl font-semibold text-card-foreground">{topic.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <CardDescription>{topic.description}</CardDescription>
                      </CardContent>
                  </Card>
                </Link>
                ))}
            </div>
        </div>
    )
}
