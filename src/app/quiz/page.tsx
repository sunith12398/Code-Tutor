
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const quizData = [
  {
    id: 1,
    question: "Which symbol is used to end a statement in C++?",
    options: ["Full Stop", "Colon", "Semicolon", "Comma"],
    answer: "Semicolon",
  },
  {
    id: 2,
    question: "What is the size of an integer in C++?",
    options: ["2 bytes", "4 bytes", "8 bytes", "Depends on the compiler"],
    answer: "Depends on the compiler",
  },
  {
    id: 3,
    question: "Which of the following is not a valid C++ keyword?",
    options: ["int", "double", "string", "main"],
    answer: "string",
  },
  {
    id: 4,
    question: "What does STL stand for in C++?",
    options: ["Standard Template Library", "Static Type Language", "Simple Task List", "Standard Type Library"],
    answer: "Standard Template Library",
  },
  {
    id: 5,
    question: "Which operator is used to access the value at an address stored in a pointer variable?",
    options: ["*", "&", "->", "."],
    answer: "*",
  },
];

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const totalQuestions = quizData.length;

  const handleSelectAnswer = (option: string) => {
    setSelectedAnswer(option);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
    }
  };
  
  const currentQuestion = quizData[currentQuestionIndex];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex items-center justify-center">
        <Card className="w-full max-w-2xl shadow-2xl">
          <CardHeader>
            <CardTitle>C++ Quiz</CardTitle>
            <CardDescription>
              Test your knowledge with these multiple-choice questions.
            </CardDescription>
            <div className="flex items-center justify-center pt-4">
               <Button onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0} variant="ghost" size="icon">
                 <ChevronLeft className="h-4 w-4" />
               </Button>
               <div className="flex items-center gap-2 mx-4">
                {Array.from({ length: totalQuestions }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentQuestionIndex(index)}
                        className={cn(
                        "h-8 w-8 rounded-full text-sm font-medium transition-colors",
                        index === currentQuestionIndex
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                    >
                    {index + 1}
                    </button>
                ))}
               </div>
               <Button onClick={handleNextQuestion} disabled={currentQuestionIndex === totalQuestions - 1} variant="ghost" size="icon">
                 <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
          </CardHeader>
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-8">{currentQuestion.question}</h2>
            <div className="grid grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => (
                <Button
                  key={option}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className="h-16 text-lg"
                  onClick={() => handleSelectAnswer(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button>Submit</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
