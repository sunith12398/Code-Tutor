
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
}

export function LanguageCard({ lang }: LanguageCardProps) {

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
        <CardFooter className="flex flex-col items-start gap-2">
            <div className="w-full">
                <p className="text-sm text-muted-foreground mb-2">Progress</p>
                <Progress value={5} className="w-full h-2" />
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
