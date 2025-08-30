
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const languages = [
  { value: "c", label: "C" },
  { value: "cpp", label: "C++" },
  { value: "python", label: "Python" },
  { value: "ruby", label: "Ruby" },
  { value: "rust", label: "Rust" },
];

const quizData = {
  c: [
    {
      id: 1,
      question: "Which header file is required for using printf() and scanf()?",
      options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<math.h>"],
      answer: "<stdio.h>",
    },
    {
      id: 2,
      question: "What is the correct way to declare a pointer in C?",
      options: ["int *ptr;", "int &ptr;", "ptr int;", "pointer int;"],
      answer: "int *ptr;",
    },
  ],
  cpp: [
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
  ],
  python: [
    {
      id: 1,
      question: "What is the output of `print(2 ** 3)`?",
      options: ["6", "8", "9", "12"],
      answer: "8",
    },
    {
      id: 2,
      question: "Which of the following is used to define a function in Python?",
      options: ["function", "def", "func", "define"],
      answer: "def",
    },
    {
      id: 3,
      question: "Which data type is immutable in Python?",
      options: ["List", "Dictionary", "Set", "Tuple"],
      answer: "Tuple",
    },
  ],
  ruby: [
    {
      id: 1,
      question: "How do you define an instance variable in Ruby?",
      options: ["@@var", "$var", "@var", "var"],
      answer: "@var",
    },
    {
      id: 2,
      question: "Which method is used to get the length of a string in Ruby?",
      options: ["size", "length", "count", "Both A and B"],
      answer: "Both A and B",
    },
  ],
  rust: [
      {
        id: 1,
        question: "What is the package manager for Rust?",
        options: ["npm", "pip", "cargo", "rustup"],
        answer: "cargo",
      },
      {
        id: 2,
        question: "Which keyword is used to declare a variable in Rust?",
        options: ["let", "var", "const", "mut"],
        answer: "let",
      },
  ]
};

type LanguageKey = keyof typeof quizData;

export default function QuizPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("c");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const currentQuiz = quizData[selectedLanguage];
  const totalQuestions = currentQuiz.length;

  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
  }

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
  
  const currentQuestion = currentQuiz[currentQuestionIndex];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="relative mb-8">
             <div className="absolute top-0 left-0">
                <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} defaultValue={selectedLanguage}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
             </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold">{languages.find(l => l.value === selectedLanguage)?.label} Quiz</h1>
              <p className="text-muted-foreground mt-2">
                Test your knowledge with these multiple-choice questions.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center pt-8">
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
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold mb-8">{currentQuestion.question}</h2>
            <div className="grid grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => (
                <Button
                  key={option}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className="h-16 text-lg transition-transform duration-200 hover:scale-105"
                  onClick={() => handleSelectAnswer(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Submit</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
