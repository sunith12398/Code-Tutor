
"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
      question: "In C, what is a `struct` used for?",
      options: ["Grouping different data types into a single unit", "Creating a loop", "Defining a function", "Allocating memory automatically"],
      answer: "Grouping different data types into a single unit",
    },
    {
      id: 2,
      question: "What does the `&` operator do when used with a variable in C?",
      options: ["It gets the memory address of the variable", "It performs a logical AND operation", "It copies the value of the variable", "It declares a new variable"],
      answer: "It gets the memory address of the variable",
    },
    {
      id: 3,
      question: "What is the purpose of the `\0` character in a C string?",
      options: ["It signifies the end of the string", "It represents a space", "It creates a new line", "It is an error character"],
      answer: "It signifies the end of the string",
    },
    {
      id: 4,
      question: "In C, when is the code inside an `else` block executed?",
      options: ["Only when all preceding `if` and `else if` conditions are false", "Always", "Only when the `if` condition is true", "When there is a compile error"],
      answer: "Only when all preceding `if` and `else if` conditions are false",
    },
    {
      id: 5,
      question: "How do you open a file for writing in C?",
      options: ["Using `fopen()` with the mode \"w\"", "Using `open_file()`", "Using `File.write()`", "Using `fopen()` with the mode \"r\""],
      answer: "Using `fopen()` with the mode \"w\"",
    },
  ],
  cpp: [
    {
      id: 1,
      question: "What is the main advantage of `std::vector` over a C-style array in C++?",
      options: ["It can automatically grow or shrink in size", "It is always faster", "It can only hold integers", "It has a fixed size"],
      answer: "It can automatically grow or shrink in size",
    },
    {
      id: 2,
      question: "In C++, what is a 'constructor'?",
      options: ["A special method that is automatically called when an object is created", "A function for destroying objects", "A variable that holds class data", "A tool for debugging code"],
      answer: "A special method that is automatically called when an object is created",
    },
    {
      id: 3,
      question: "What problem do smart pointers like `std::unique_ptr` help solve?",
      options: ["They help prevent memory leaks by managing memory automatically", "They make the program run faster", "They are pointers that can point to multiple objects at once", "They are used for arithmetic operations"],
      answer: "They help prevent memory leaks by managing memory automatically",
    },
    {
      id: 4,
      question: "What does the `private` keyword in a C++ class do?",
      options: ["It restricts access to members from outside the class", "It makes the members visible to everyone", "It deletes the members", "It makes the class run in a private mode"],
      answer: "It restricts access to members from outside the class",
    },
    {
      id: 5,
      question: "What is the purpose of the Standard Template Library (STL) in C++?",
      options: ["To provide a collection of well-tested, efficient data structures and algorithms", "To create user interfaces", "To handle network connections", "To design 3D graphics"],
      answer: "To provide a collection of well-tested, efficient data structures and algorithms",
    },
  ],
  python: [
    {
      id: 1,
      question: "What is a 'list comprehension' in Python used for?",
      options: ["Creating a new list based on an existing one in a concise way", "Commenting out a list", "Defining a function", "A special type of list that is immutable"],
      answer: "Creating a new list based on an existing one in a concise way",
    },
    {
      id: 2,
      question: "What is the key difference between a list and a tuple in Python?",
      options: ["Lists are mutable, while tuples are immutable", "Lists can only hold numbers, and tuples can only hold strings", "Tuples are faster for all operations", "There is no difference"],
      answer: "Lists are mutable, while tuples are immutable",
    },
    {
      id: 3,
      question: "In a Python class, what is the `__init__()` method?",
      options: ["The constructor method that initializes a new object", "A method for destroying an object", "A private method for internal use only", "A method that returns the class name"],
      answer: "The constructor method that initializes a new object",
    },
    {
      id: 4,
      question: "What does it mean that Python is 'dynamically typed'?",
      options: ["You don't have to declare the type of a variable; it's determined at runtime", "Variables must have their type declared", "Python code is very dynamic and fast", "All variables are of type 'dynamic'"],
      answer: "You don't have to declare the type of a variable; it's determined at runtime",
    },
    {
      id: 5,
      question: "What is a dictionary in Python used for?",
      options: ["Storing a collection of key-value pairs", "Storing an ordered sequence of items", "Storing only unique items", "A list of definitions for a spellchecker"],
      answer: "Storing a collection of key-value pairs",
    },
  ],
  ruby: [
    {
      id: 1,
      question: "In Ruby, what is a 'block'?",
      options: ["A chunk of code that can be passed to a method", "A type of variable", "An error in the program", "A way to comment out code"],
      answer: "A chunk of code that can be passed to a method",
    },
    {
      id: 2,
      question: "What does 'implicit return' mean in a Ruby method?",
      options: ["The value of the last evaluated expression is automatically returned", "You must use the `return` keyword", "Methods cannot return values", "The method returns `nil` by default"],
      answer: "The value of the last evaluated expression is automatically returned",
    },
    {
      id: 3,
      question: "What is a `Hash` in Ruby?",
      options: ["A collection of key-value pairs", "A collection of ordered, indexed items", "A special type of string", "A collection of unique items"],
      answer: "A collection of key-value pairs",
    },
    {
      id: 4,
      question: "What is the purpose of the `Enumerable` module in Ruby?",
      options: ["To provide powerful methods for searching, sorting, and iterating over collections", "To handle network errors", "To count the number of variables in a program", "To define class inheritance"],
      answer: "To provide powerful methods for searching, sorting, and iterating over collections",
    },
    {
      id: 5,
      question: "In a Ruby class, what is the name of the method that acts as the constructor?",
      options: ["initialize", "__init__", "constructor", "new"],
      answer: "initialize",
    },
  ],
  rust: [
    {
      id: 1,
      question: "What is the core principle of Rust's ownership system?",
      options: ["Every value has a single owner, and when the owner goes out of scope, the value is dropped", "Every value can have multiple owners", "Memory is managed by a garbage collector", "You must manually free all memory"],
      answer: "Every value has a single owner, and when the owner goes out of scope, the value is dropped",
    },
    {
      id: 2,
      question: "In Rust, what does it mean to 'borrow' a value?",
      options: ["To create a reference (`&`) to the value without taking ownership", "To copy the value", "To permanently move the value", "To convert the value to a pointer"],
      answer: "To create a reference (`&`) to the value without taking ownership",
    },
    {
      id: 3,
      question: "What is the purpose of the `Result<T, E>` enum in Rust?",
      options: ["To handle operations that might fail, returning either `Ok(T)` or `Err(E)`", "To store the result of a mathematical calculation", "To compare two values", "To create a list of results"],
      answer: "To handle operations that might fail, returning either `Ok(T)` or `Err(E)`",
    },
    {
      id: 4,
      question: "In Rust, how do you define methods for a `struct`?",
      options: ["In an `impl` (implementation) block", "Inside the struct definition", "In a separate `class` block", "As global functions"],
      answer: "In an `impl` (implementation) block",
    },
    {
      id: 5,
      question: "What are 'iterators' in Rust known for being?",
      options: ["'Lazy', meaning they don't do any work until consumed", "'Eager', meaning they compute all values at once", "Only usable on arrays", "Unsafe and rarely used"],
      answer: "'Lazy', meaning they don't do any work until consumed",
    },
  ],
};

type LanguageKey = keyof typeof quizData;
type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  answer: string;
};

// Fisher-Yates shuffle algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function QuizPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("c");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<QuizQuestion[]>([]);

  useEffect(() => {
    // This effect runs whenever the selectedLanguage changes
    const originalQuestions = quizData[selectedLanguage];
    
    // Shuffle the questions
    const shuffledQuestions = shuffleArray(originalQuestions);

    // Shuffle the options for each question
    const questionsWithShuffledOptions = shuffledQuestions.map(q => ({
      ...q,
      options: shuffleArray(q.options)
    }));
    
    setCurrentQuiz(questionsWithShuffledOptions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
  }, [selectedLanguage]);


  const handleLanguageChange = (lang: LanguageKey) => {
    setSelectedLanguage(lang);
  }

  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(option);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuiz.length - 1) {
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
  
  if (currentQuiz.length === 0) {
    return <div>Loading quiz...</div>;
  }
  
  const currentQuestion = currentQuiz[currentQuestionIndex];
  const totalQuestions = currentQuiz.length;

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
        <div className="w-full max-w-4xl">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className="flex-1 w-full sm:w-auto">
                <Select onValueChange={(value) => handleLanguageChange(value as LanguageKey)} defaultValue={selectedLanguage}>
                <SelectTrigger className="w-full sm:w-40">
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
              <h1 className="text-3xl sm:text-4xl font-bold">{languages.find(l => l.value === selectedLanguage)?.label} Quiz</h1>
            </div>
            <div className="flex-1"></div>
          </div>
           <p className="text-muted-foreground text-center mb-12">
                Test your knowledge with these multiple-choice questions.
            </p>

            <div className="mb-8">
                <div className="flex items-center justify-center mb-8">
                    <Button onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0} variant="outline" size="icon">
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex-1 text-center mx-4">
                      <p className="text-lg font-semibold text-muted-foreground">
                        Question {currentQuestionIndex + 1} of {totalQuestions}
                      </p>
                    </div>
                    <Button onClick={handleNextQuestion} disabled={currentQuestionIndex === totalQuestions - 1} variant="outline" size="icon">
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>

                <div className="text-center p-4 sm:p-8">
                    <h2 className="text-2xl md:text-3xl font-bold mb-10 min-h-[6rem] flex items-center justify-center">{currentQuestion.question}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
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
                            <div className="font-bold mr-4 text-primary">{String.fromCharCode(65 + index)}</div>
                            <div className="flex-1 font-medium">{option}</div>
                        </div>
                        </Card>
                    ))}
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
