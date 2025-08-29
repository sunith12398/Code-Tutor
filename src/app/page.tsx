import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lightbulb, Image as ImageIcon } from "lucide-react";
import { AskTutorForm } from "@/components/ask-tutor-form";
import { AnalyzeCodeImageForm } from "@/components/analyze-code-image-form";
import Image from "next/image";

export default function Home() {
  const userName = "Alex";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center text-center text-white">
          <Image
            src="https://picsum.photos/1200/800"
            alt="An abstract image representing code"
            fill
            className="object-cover"
            priority
            data-ai-hint="programming technology"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 p-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Unlock Your C Programming Potential
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Your journey to mastering C starts here. Interactive lessons, AI-powered help, and more.
            </p>
            <Button size="lg" className="text-lg py-6 px-8">
              Start Learning
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
           <div className="max-w-4xl mx-auto text-center mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Welcome back, {userName}!
              </h2>
              <p className="text-lg text-muted-foreground">
                What would you like to do today?
              </p>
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
              </CardContent>
              <div className="p-6 pt-0">
                <AskTutorForm />
              </div>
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
              </CardContent>
              <div className="p-6 pt-0">
                <AnalyzeCodeImageForm />
              </div>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
