import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lightbulb, Image as ImageIcon } from "lucide-react";
import { AskTutorForm } from "@/components/ask-tutor-form";
import { AnalyzeCodeImageForm } from "@/components/analyze-code-image-form";

export default function Home() {
  const userName = "Alex";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 font-headline">
            Welcome back, {userName}!
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            What would you like to learn today?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-secondary p-3 rounded-full">
                        <BookOpen className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <CardTitle className="text-xl font-semibold">Continue Learning</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  You were last learning about pointers in C. Pick up where you left off.
                </CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                 <Button className="w-full">
                    Continue lesson
                 </Button>
              </div>
            </Card>

            <Card className="flex flex-col">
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
          </div>
          
          <Card className="flex flex-col">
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
      </main>
    </div>
  );
}
