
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

const topicsData = {
  c: {
    beginner: [
      { title: "Hello World", description: "Your first program", slug: "hello-world" },
      { title: "Variables & Data Types", description: "Store and manipulate data", slug: "variables-data-types" },
      { title: "Operators", description: "Arithmetic and logical operations", slug: "operators" },
      { title: "Control Flow", description: "If, else, and switch statements", slug: "control-flow" },
    ],
    intermediate: [
      { title: "Functions", description: "Reusable blocks of code", slug: "functions" },
      { title: "Arrays & Strings", description: "Storing collections of data", slug: "arrays-strings" },
      { title: "Pointers", description: "Working with memory addresses", slug: "pointers" },
      { title: "Structs", description: "Custom data types", slug: "structs" },
    ],
    advanced: [
      { title: "File I/O", description: "Reading from and writing to files", slug: "file-io" },
      { title: "Dynamic Memory Allocation", description: "Using malloc and free", slug: "memory-management" },
      { title: "Function Pointers", description: "Pointers that point to functions", slug: "function-pointers" },
      { title: "Preprocessor Macros", description: "Advanced preprocessor usage", slug: "macros" },
    ],
    expert: [
      { title: "Data Structures", description: "Implementing linked lists, stacks", slug: "data-structures" },
      { title: "Multi-threading", description: "Writing concurrent programs", slug: "multi-threading" },
      { title: "Socket Programming", description: "Networking with sockets", slug: "networking" },
      { title: "Bit Manipulation", description: "Low-level bitwise operations", slug: "bit-manipulation" },
    ],
  },
  cpp: {
    beginner: [
      { title: "Hello World", description: "Your first C++ program", slug: "hello-world" },
      { title: "Variables and Types", description: "Primitive data types", slug: "variables-types" },
      { title: "Operators", description: "Arithmetic, relational, logical", slug: "operators" },
      { title: "Control Structures", description: "If, switch, loops", slug: "control-structures" },
    ],
    intermediate: [
      { title: "Functions", description: "Defining and calling functions", slug: "functions" },
      { title: "Classes and Objects", description: "Introduction to OOP", slug: "classes-objects" },
      { title: "Inheritance", description: "Base and derived classes", slug: "inheritance" },
      { title: "Polymorphism", description: "Virtual functions and dynamic binding", slug: "polymorphism" },
    ],
    advanced: [
      { title: "Templates", description: "Generic programming", slug: "templates" },
      { title: "STL Containers", description: "Vector, list, map, etc.", slug: "stl-containers" },
      { title: "Exception Handling", description: "Try, catch, throw", slug: "exception-handling" },
      { title: "Smart Pointers", description: "RAII and memory management", slug: "smart-pointers" },
    ],
    expert: [
        { title: "Move Semantics", description: "Rvalue references and move", slug: "move-semantics" },
        { title: "Concurrency", description: "Threads, mutexes, and atomics", slug: "concurrency" },
        { title: "Metaprogramming", description: "Compile-time programming with templates", slug: "metaprogramming" },
        { title: "Design Patterns", description: "Common solutions to recurring problems", slug: "design-patterns" },
    ],
  },
  python: {
    beginner: [
      { title: "Hello World", description: "Your first Python script", slug: "hello-world" },
      { title: "Variables & Types", description: "Numbers, strings, booleans", slug: "variables-types" },
      { title: "Lists, Tuples, Dictionaries", description: "Core data structures", slug: "data-structures" },
      { title: "Control Flow", description: "If statements and loops", slug: "control-flow" },
    ],
    intermediate: [
      { title: "Functions", description: "Defining and using functions", slug: "functions" },
      { title: "Classes and Objects", description: "Object-Oriented Programming", slug: "classes-objects" },
      { title: "Modules and Packages", description: "Organizing your code", slug: "modules-packages" },
      { title: "File I/O", description: "Working with files", slug: "file-io" },
    ],
    advanced: [
      { title: "Decorators", description: "Modifying functions", slug: "decorators" },
      { title: "Generators", description: "Memory-efficient iteration", slug: "generators" },
      { title: "Comprehensions", description: "Concise list/dict creation", slug: "comprehensions" },
      { title: "Exception Handling", description: "Dealing with errors", slug: "exception-handling" },
    ],
    expert: [
      { title: "Metaclasses", description: "Advanced class creation", slug: "metaclasses" },
      { title: "Concurrency", description: "Asyncio and multithreading", slug: "concurrency" },
      { title: "Performance Optimization", description: "Writing efficient Python", slug: "performance" },
      { title: "Python C API", description: "Extending Python with C", slug: "c-api" },
    ],
  },
  ruby: {
    beginner: [
      { title: "Hello World", description: "Your first Ruby script", slug: "hello-world" },
      { title: "Variables and Constants", description: "Storing data", slug: "variables-constants" },
      { title: "Data Types", description: "Numbers, Strings, Booleans", slug: "data-types" },
      { title: "Methods", description: "Reusable code blocks", slug: "methods" },
    ],
    intermediate: [
      { title: "Classes and Objects", description: "Ruby's OOP", slug: "classes-objects" },
      { title: "Blocks, Procs, Lambdas", description: "Closures in Ruby", slug: "blocks-procs-lambdas" },
      { title: "Modules and Mixins", description: "Code organization", slug: "modules-mixins" },
      { title: "Enumerable Module", description: "Powerful iteration", slug: "enumerable" },
    ],
    advanced: [
      { title: "Metaprogramming", description: "Writing code that writes code", slug: "metaprogramming" },
      { title: "Gems", description: "Using and creating libraries", slug: "gems" },
      { title: "File and I/O", description: "Working with files", slug: "file-io" },
      { title: "Concurrency", description: "Threads and Fibers", slug: "concurrency" },
    ],
    expert: [
      { title: "Ruby C Extension", description: "Writing C code for Ruby", slug: "c-extension" },
      { title: "DSL Creation", description: "Domain-Specific Languages", slug: "dsl-creation" },
      { title: "Ruby Internals", description: "How Ruby works under the hood", slug: "ruby-internals" },
      { title: "Advanced Metaprogramming", description: "Refining metaprogramming techniques", slug: "advanced-metaprogramming" },
    ],
  },
  rust: {
    beginner: [
      { title: "Hello, World!", description: "Your first Rust program", slug: "hello-world" },
      { title: "Variables and Mutability", description: "let and mut", slug: "variables-mutability" },
      { title: "Data Types", description: "Scalar and compound types", slug: "data-types" },
      { title: "Functions", description: "Defining and calling functions", slug: "functions" },
    ],
    intermediate: [
      { title: "Ownership", description: "Rust's core concept", slug: "ownership" },
      { title: "Structs", description: "Custom data types", slug: "structs" },
      { title: "Enums and Pattern Matching", description: "Control flow with match", slug: "enums-pattern-matching" },
      { title: "Error Handling", description: "Result and Option enums", slug: "error-handling" },
    ],
    advanced: [
      { title: "Traits", description: "Shared behavior", slug: "traits" },
      { title: "Lifetimes", description: "Ensuring references are valid", slug: "lifetimes" },
      { title: "Smart Pointers", description: "Box, Rc, RefCell", slug: "smart-pointers" },
      { title: "Concurrency", description: "Fearless concurrency with threads", slug: "concurrency" },
    ],
    expert: [
      { title: "Macros", description: "Declarative and procedural macros", slug: "macros" },
      { title: "Unsafe Rust", description: "Opting out of some guarantees", slug: "unsafe-rust" },
      { title: "FFI", description: "Foreign Function Interface", slug: "ffi" },
      { title: "Async Programming", description: "Futures and async/await", slug: "async-programming" },
    ],
  },
};


type LanguageKey = keyof typeof languageData;
type TopicsKey = keyof typeof topicsData;

export default function LanguagePage() {
  const params = useParams();
  const language = params.language as string;

  if (!languageData[language as LanguageKey]) {
    notFound();
  }

  const lang = languageData[language as LanguageKey];
  const topics = topicsData[language as TopicsKey];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Link href="/learn">
              <Button variant="ghost" className="mb-4 -ml-4">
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
