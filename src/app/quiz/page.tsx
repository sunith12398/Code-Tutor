
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";
import { Card } from "@/components/ui/card";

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
    {
      id: 3,
      question: "What is the purpose of the `volatile` keyword in C?",
      options: ["To prevent compiler optimization on a variable", "To declare a constant variable", "To indicate a variable can be modified by the OS", "To create a volatile memory region"],
      answer: "To prevent compiler optimization on a variable",
    },
    {
      id: 4,
      question: "Which function is used to deallocate memory allocated by `malloc()`?",
      options: ["dealloc()", "delete()", "free()", "remove()"],
      answer: "free()",
    },
    {
      id: 5,
      question: "What does the `sizeof` operator in C return?",
      options: ["The size of a variable in bits", "The size of a variable in bytes", "The number of elements in an array", "The memory address of a variable"],
      answer: "The size of a variable in bytes",
    },
    {
      id: 6,
      question: "How do you define a macro in C?",
      options: ["#macro", "#define", "macro", "define"],
      answer: "#define",
    },
    {
      id: 7,
      question: "What is the difference between `++i` and ``i++`?",
      options: ["No difference", "``i increments then returns, `i++` returns then increments", "`i++` is faster", "``i is for integers only"],
      answer: "``i increments then returns, `i++` returns then increments",
    },
    {
      id: 8,
      question: "Which of the following is NOT a valid C keyword?",
      options: ["auto", "switch", "register", "array"],
      answer: "array",
    },
    {
      id: 9,
      question: "What is the purpose of the `typedef` keyword?",
      options: ["To define a new data type", "To create an alias for an existing data type", "To declare a variable type", "To define a function's return type"],
      answer: "To create an alias for an existing data type",
    },
    {
      id: 10,
      question: "How do you open a file for writing in C?",
      options: ["fopen(\"file.txt\", \"w\")", "open(\"file.txt\", \"write\")", "fopen(\"file.txt\", \"write\")", "open(\"file.txt\", \"w\")"],
      answer: "fopen(\"file.txt\", \"w\")",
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
    {
      id: 6,
      question: "What is a constructor in C++?",
      options: ["A function that is called when an object is created", "A function to destroy an object", "A function to copy an object", "A special type of variable"],
      answer: "A function that is called when an object is created",
    },
    {
      id: 7,
      question: "Which keyword is used for inheritance in C++?",
      options: ["inherits", "extends", ": (colon)", "->"],
      answer: ": (colon)",
    },
    {
      id: 8,
      question: "What is function overloading?",
      options: ["Defining multiple functions with the same name but different parameters", "A function that calls itself", "Overriding a function in a derived class", "A function with a variable number of arguments"],
      answer: "Defining multiple functions with the same name but different parameters",
    },
    {
      id: 9,
      question: "Which header is required for using `std::vector`?",
      options: ["<iostream>", "<vector>", "<string>", "<algorithm>"],
      answer: "<vector>",
    },
    {
      id: 10,
      question: "What does `nullptr` represent in C++?",
      options: ["A null character", "A null pointer constant", "The number zero", "An uninitialized variable"],
      answer: "A null pointer constant",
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
    {
      id: 4,
      question: "What is the result of `len('hello')`?",
      options: ["4", "5", "6", "Error"],
      answer: "5",
    },
    {
      id: 5,
      question: "How do you start a single-line comment in Python?",
      options: ["//", "/*", "#", "<!--"],
      answer: "#",
    },
    {
      id: 6,
      question: "Which method removes the last element from a list and returns it?",
      options: ["remove()", "discard()", "pop()", "delete()"],
      answer: "pop()",
    },
    {
      id: 7,
      question: "What keyword is used to handle exceptions in Python?",
      options: ["try/except", "try/catch", "if/else", "do/while"],
      answer: "try/except",
    },
    {
      id: 8,
      question: "Which of the following creates a dictionary in Python?",
      options: ["[]", "()", "{}", "list()"],
      answer: "{}",
    },
    {
      id: 9,
      question: "What is the correct file extension for Python files?",
      options: [".pyth", ".pt", ".py", ".p"],
      answer: ".py",
    },
    {
      id: 10,
      question: "What does `pip` stand for?",
      options: ["Pip Installs Packages", "Python Installation Program", "Preferred Installer Program", "Python Internal Packages"],
      answer: "Preferred Installer Program",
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
    {
      id: 3,
      question: "In Ruby, what is a block?",
      options: ["A section of code enclosed in `{}` or `do..end`", "A type of variable", "A way to define a class", "A conditional statement"],
      answer: "A section of code enclosed in `{}` or `do..end`",
    },
    {
      id: 4,
      question: "What is the equivalent of a Python dictionary in Ruby?",
      options: ["Array", "Object", "Hash", "List"],
      answer: "Hash",
    },
    {
      id: 5,
      question: "Which keyword defines a method in Ruby?",
      options: ["function", "def", "method", "define"],
      answer: "def",
    },
    {
      id: 6,
      question: "What does `nil` represent in Ruby?",
      options: ["The number zero", "An empty string", "Absence of a value", "A boolean false"],
      answer: "Absence of a value",
    },
    {
      id: 7,
      question: "How do you print output to the console in Ruby?",
      options: ["print()", "console.log()", "puts", "echo"],
      answer: "puts",
    },
    {
      id: 8,
      question: "What is Ruby on Rails?",
      options: ["A Ruby library", "A web application framework", "A database system", "A package manager"],
      answer: "A web application framework",
    },
    {
      id: 9,
      question: "Which symbol represents a Symbol in Ruby?",
      options: ["&", "$", "@", ":"],
      answer: ":",
    },
    {
      id: 10,
      question: "How do you create a single-line comment in Ruby?",
      options: ["//", "/*", "#", "--"],
      answer: "#",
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
      {
        id: 3,
        question: "What is the main concept behind Rust's memory safety?",
        options: ["Garbage Collection", "Manual Memory Management", "Ownership and Borrowing", "Smart Pointers"],
        answer: "Ownership and Borrowing",
      },
      {
        id: 4,
        question: "Which keyword makes a variable mutable?",
        options: ["mut", "mutable", "var", "change"],
        answer: "mut",
      },
      {
        id: 5,
        question: "What is the entry point of a Rust program?",
        options: ["start()", "main()", "begin()", "init()"],
        answer: "main()",
      },
      {
        id: 6,
        question: "How do you handle errors in Rust?",
        options: ["try/catch blocks", "Result enum", "Exceptions", "Assertions"],
        answer: "Result enum",
      },
      {
        id: 7,
        question: "What is a 'crate' in Rust?",
        options: ["A variable type", "A module or library", "A function", "A data structure"],
        answer: "A module or library",
      },
      {
        id: 8,
        question: "Which of the following is a Rust primitive type for a 32-bit signed integer?",
        options: ["int32", "i32", "s32", "signed32"],
        answer: "i32",
      },
      {
        id: 9,
        question: "What does the `::` operator do in Rust?",
        options: ["Function execution", "Namespace resolution", "Pointer dereferencing", "Type casting"],
        answer: "Namespace resolution",
      },
      {
        id: 10,
        question: "How do you create a new string in Rust?",
        options: ["String::new()", "new String()", "string()", "create_string()"],
        answer: "String::new()",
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
    if (selectedAnswer === null) {
      setSelectedAnswer(option);
    }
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

  const getOptionClass = (option: string) => {
    if (selectedAnswer === null) {
      return "border-border bg-card hover:bg-accent hover:border-primary cursor-pointer";
    }

    const isCorrect = option === currentQuestion.answer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
      return "bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    }
    if (isSelected && !isCorrect) {
      return "bg-red-100 border-red-500 text-red-800 dark:bg-red-900/30 dark:text-red-400";
    }
    return "border-border bg-card text-muted-foreground cursor-not-allowed";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col items-center">
        <div className="w-full max-w-3xl">
           <div className="w-full mb-8">
            <Link href="/learn">
              <Button variant="ghost" className="-ml-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Learn
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-4">
            <div className="flex-1">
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
            <div className="flex-1 text-center">
              <h1 className="text-3xl font-bold">{languages.find(l => l.value === selectedLanguage)?.label} Quiz</h1>
            </div>
            <div className="flex-1"></div>
          </div>
           <p className="text-muted-foreground text-center mb-8">
                Test your knowledge with these multiple-choice questions.
            </p>

            <Card className="p-6 sm:p-8">
                <div className="flex items-center justify-center mb-8">
                    <Button onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0} variant="ghost" size="icon">
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center gap-2 mx-4">
                    {Array.from({ length: totalQuestions }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentQuestionIndex(index);
                                setSelectedAnswer(null);
                            }}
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
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>

                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-8 min-h-[6rem] flex items-center justify-center">{currentQuestion.question}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                        <Card
                        key={option}
                        className={cn(
                            "h-auto min-h-[4rem] rounded-lg border-2 p-4 flex items-center justify-start text-left transition-all duration-200 shadow-sm",
                            getOptionClass(option)
                        )}
                        onClick={() => handleSelectAnswer(option)}
                        >
                        <div className="flex items-center w-full">
                            <div className="font-bold mr-4">{String.fromCharCode(65 + index)}</div>
                            <div className="flex-1">{option}</div>
                        </div>
                        </Card>
                    ))}
                    </div>
                </div>
            </Card>

            <div className="flex justify-end mt-8">
                <Button variant="outline" className="bg-white text-black hover:bg-gray-100">Submit Quiz</Button>
            </div>

        </div>
      </main>
    </div>
  );
}
