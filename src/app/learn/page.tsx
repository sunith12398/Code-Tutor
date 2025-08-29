
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const languages = [
  {
    name: "C",
    description: "Low-Level Programming Language",
    href: "/learn/c",
  },
  {
    name: "Python",
    description: "High-level, versatile language",
    href: "/learn/python",
  },
  {
    name: "C++",
    description: "Object-oriented C extension",
    href: "/learn/cpp",
  },
  {
    name: "Ruby",
    description: "Dynamic, elegant language",
    href: "/learn/ruby",
  },
  {
    name: "Rust",
    description: "Systems programming language",
    href: "/learn/rust",
  },
];

export default function LearnPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Select a <span className="text-primary">Language</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Choose a Programming Language to Start your Learning Journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {languages.map((lang) => (
            <Link href={lang.href} key={lang.name} className="block">
              <Card className="h-full flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-transform duration-200">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-foreground">{lang.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{lang.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
