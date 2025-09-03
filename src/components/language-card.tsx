
"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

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

  const progressPercentage = total > 0 ? (progress / total) * 100 : 0;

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
            <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-muted-foreground font-medium">
                    Progress
                </p>
                <p className="text-sm font-semibold text-foreground">
                    {progress} / {total}
                </p>
            </div>
            <Progress value={progressPercentage} className="h-2"/>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
