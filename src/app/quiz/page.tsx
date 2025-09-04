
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
  { value: "java", label: "Java" },
  { value: "rust", label: "Rust" },
];

const quizData = {
  c: [
    {
      id: 1,
      question: "What is a `pointer` in C?",
      options: ["A variable that stores a memory address", "A type of loop", "A function for printing text", "A way to define a constant"],
      answer: "A variable that stores a memory address",
    },
    {
      id: 2,
      question: "In C, how is a string represented?",
      options: ["As a null-terminated array of characters", "As a built-in `string` data type", "As a list of integers", "As a special `text` object"],
      answer: "As a null-terminated array of characters",
    },
    {
      id: 3,
      question: "What is the purpose of the `struct` keyword in C?",
      options: ["To group different data types into a single custom type", "To create a conditional statement", "To allocate memory on the heap", "To include a library"],
      answer: "To group different data types into a single custom type",
    },
    {
      id: 4,
      question: "How do you get the memory address of a variable in C?",
      options: ["Using the ampersand `&` operator", "Using the asterisk `*` operator", "Using the `address()` function", "It is not possible to get the address"],
      answer: "Using the ampersand `&` operator",
    },
    {
      id: 5,
      question: "What does the `fopen()` function in C return on failure?",
      options: ["`NULL`", "`-1`", "`0`", "It crashes the program"],
      answer: "`NULL`",
    },
  ],
  cpp: [
    {
      id: 1,
      question: "What is the primary advantage of `std::vector` over a C-style array?",
      options: ["It can automatically manage its size, growing or shrinking as needed", "It is always faster for all operations", "It can only store integer types", "It is a fixed-size container"],
      answer: "It can automatically manage its size, growing or shrinking as needed",
    },
    {
      id: 2,
      question: "In C++, what is a 'constructor'?",
      options: ["A special method that is automatically called when an object of a class is created", "A function for deleting objects", "A tool for debugging memory leaks", "A variable that holds class information"],
      answer: "A special method that is automatically called when an object of a class is created",
    },
    {
      id: 3,
      question: "What problem do smart pointers like `std::unique_ptr` solve?",
      options: ["They help prevent memory leaks by automatically managing dynamically allocated memory", "They make pointer arithmetic safer", "They are a replacement for all raw pointers", "They make the program compile faster"],
      answer: "They help prevent memory leaks by automatically managing dynamically allocated memory",
    },
    {
      id: 4,
      question: "What does the `private` keyword in a C++ class signify?",
      options: ["That the member can only be accessed by other methods within the same class", "That the member is visible to all parts of the program", "That the member is constant and cannot be changed", "That the member is stored in a secure part of memory"],
      answer: "That the member can only be accessed by other methods within the same class",
    },
    {
      id: 5,
      question: "What is a 'template' in C++ used for?",
      options: ["To write generic functions and classes that can work with any data type", "To define the layout of a user interface", "To create pre-compiled header files", "To handle exceptions and errors"],
      answer: "To write generic functions and classes that can work with any data type",
    },
  ],
  python: [
    {
      id: 1,
      question: "What is a 'list comprehension' in Python?",
      options: ["A concise way to create a new list by performing an operation on each item of an existing iterable", "A special type of list that is immutable", "A function for understanding list memory usage", "A method for commenting out a list"],
      answer: "A concise way to create a new list by performing an operation on each item of an existing iterable",
    },
    {
      id: 2,
      question: "What is the key difference between a Python `list` and a `tuple`?",
      options: ["Lists are mutable (changeable), while tuples are immutable (unchangeable)", "Lists can only hold numbers, and tuples can only hold strings", "Tuples are faster for all operations", "There is no difference"],
      answer: "Lists are mutable (changeable), while tuples are immutable (unchangeable)",
    },
    {
      id: 3,
      question: "In a Python class, what is the purpose of the `__init__()` method?",
      options: ["It is the constructor, used to initialize the attributes of a new object", "It is the destructor, called when an object is deleted", "It is a private method for internal calculations", "It returns the class name as a string"],
      answer: "It is the constructor, used to initialize the attributes of a new object",
    },
    {
      id: 4,
      question: "In Python, what is a `dictionary`?",
      options: ["An unordered collection of key-value pairs", "An ordered sequence of items", "A collection that only stores unique items", "A list of definitions used by the interpreter"],
      answer: "An unordered collection of key-value pairs",
    },
    {
      id: 5,
      question: "What does the `with` statement in Python do when used with files?",
      options: ["It automatically handles closing the file, even if errors occur", "It opens the file in a special, write-protected mode", "It increases the speed of file operations", "It allows multiple files to be opened at once"],
      answer: "It automatically handles closing the file, even if errors occur",
    },
  ],
  java: [
    {
      id: 1,
      question: "What is the main entry point for a Java application?",
      options: ["`public static void main(String[] args)`", "`public void main()`", "`static void start()`", "`public static main()`"],
      answer: "`public static void main(String[] args)`",
    },
    {
      id: 2,
      question: "What is the key difference between an `interface` and an `abstract class` in Java?",
      options: ["A class can implement multiple interfaces but can only extend one abstract class", "Interfaces can have implemented methods, but abstract classes cannot", "Abstract classes cannot have constructors, but interfaces can", "Interfaces are for data, abstract classes are for methods"],
      answer: "A class can implement multiple interfaces but can only extend one abstract class",
    },
    {
      id: 3,
      question: "In Java, what does the `final` keyword mean when applied to a variable?",
      options: ["The variable's value cannot be changed after it is initialized", "The variable must be the last one declared in the method", "The variable is visible to all classes", "The variable is garbage collected last"],
      answer: "The variable's value cannot be changed after it is initialized",
    },
    {
      id: 4,
      question: "What is the purpose of a `try-catch` block in Java?",
      options: ["To handle exceptions and prevent the program from crashing", "To create a loop that tries to execute code multiple times", "To test code performance", "To define a new thread of execution"],
      answer: "To handle exceptions and prevent the program from crashing",
    },
    {
      id: 5,
      question: "Which of these is a core principle of Object-Oriented Programming that Java heavily relies on?",
      options: ["Encapsulation (bundling data and methods together)", "Functional programming", "Procedural execution", "Manual memory management"],
      answer: "Encapsulation (bundling data and methods together)",
    },
  ],
  rust: [
    {
      id: 1,
      question: "What is the core principle of Rust's ownership system?",
      options: ["Every value has a single owner, and when the owner goes out of scope, the value is dropped", "Every value can have multiple owners at the same time", "Memory is managed by a garbage collector", "You must manually free all memory with `free()`"],
      answer: "Every value has a single owner, and when the owner goes out of scope, the value is dropped",
    },
    {
      id: 2,
      question: "In Rust, what does it mean to 'borrow' a value?",
      options: ["To create a reference (`&`) to the value without taking ownership", "To make a full copy of the value", "To permanently move the value to a new variable", "To convert the value to a raw pointer"],
      answer: "To create a reference (`&`) to the value without taking ownership",
    },
    {
      id: 3,
      question: "What is the purpose of the `Result<T, E>` enum in Rust?",
      options: ["To handle operations that might fail, returning either an `Ok(T)` on success or an `Err(E)` on failure", "To store the result of a mathematical calculation", "To compare two values for equality", "To create a list of results from a loop"],
      answer: "To handle operations that might fail, returning either an `Ok(T)` on success or an `Err(E)` on failure",
    },
    {
      id: 4,
      question: "In Rust, how do you define methods for a `struct`?",
      options: ["Inside an `impl` (implementation) block", "Directly inside the struct definition", "In a separate `class` block", "As global functions that take the struct as the first parameter"],
      answer: "Inside an `impl` (implementation) block",
    },
    {
      id: 5,
      question: "In Rust, why are variables immutable by default?",
      options: ["To encourage writing safer, more predictable code by making you opt-in to mutability", "Because immutable variables are faster", "To save memory", "It is a holdover from older programming languages"],
      answer: "To encourage writing safer, more predictable code by making you opt-in to mutability",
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
