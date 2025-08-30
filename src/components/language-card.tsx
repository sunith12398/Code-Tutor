
"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface LanguageCardProps {
  lang: {
    name: string;
    slug: string;
    description: string;
  };
  progress: number;
  total: number;
}

export function LanguageCard({ lang, progress, total }: LanguageCardProps) {

  const handleSelectLanguage = (langName: string) => {
    localStorage.setItem('selectedLanguage', langName);
  };

  return (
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
                {progress} / {total} topics completed
              </p>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{ width: `${(progress / total) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
