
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
      question: "In C, what is the primary purpose of the `#include <stdio.h>` directive?",
      options: ["To declare standard variables", "To include the standard input/output library", "To start the main function", "To define a new data type"],
      answer: "To include the standard input/output library",
    },
    {
      id: 2,
      question: "What does the `%d` format specifier mean in a `printf` statement?",
      options: ["It's a placeholder for a decimal (integer) value", "It's a placeholder for a double value", "It stands for 'display'", "It divides the number by 100"],
      answer: "It's a placeholder for a decimal (integer) value",
    },
    {
      id: 3,
      question: "What is the result of the expression `10 % 3` in C?",
      options: ["3", "3.33", "1", "0"],
      answer: "1",
    },
    {
      id: 4,
      question: "In an `if-else if-else` chain, when is the `else` block executed?",
      options: ["Always", "Only when the `if` condition is false", "Only when all preceding `if` and `else if` conditions are false", "Never"],
      answer: "Only when all preceding `if` and `else if` conditions are false",
    },
    {
      id: 5,
      question: "In C, array indexing always starts at which number?",
      options: ["1", "-1", "0", "It depends on the declaration"],
      answer: "0",
    },
    {
      id: 6,
      question: "What special character is automatically added to the end of a string literal like \"hello\"?",
      options: ["Newline character (\\n)", "Null character (\\0)", "End-of-file (EOF)", "Tab character (\\t)"],
      answer: "Null character (\\0)",
    },
    {
      id: 7,
      question: "What does a pointer variable store?",
      options: ["An integer value", "A character", "A memory address", "A floating-point number"],
      answer: "A memory address",
    },
    {
      id: 8,
      question: "How do you simulate an 'object' in C, grouping different data types together?",
      options: ["Using an `enum`", "Using a `class`", "Using a `struct`", "Using an array"],
      answer: "Using a `struct`",
    },
    {
      id: 9,
      question: "Which function is used to open a file in C?",
      options: ["open()", "file_open()", "fopen()", "start_file()"],
      answer: "fopen()",
    },
    {
      id: 10,
      question: "What is the purpose of a function-like macro in C?",
      options: ["To define a true function", "To perform a simple text replacement before compilation", "To create a new data type", "To manage memory automatically"],
      answer: "To perform a simple text replacement before compilation",
    },
  ],
  cpp: [
    {
      id: 1,
      question: "What does `std::cout` represent in C++?",
      options: ["A standard function for counting", "The standard character output stream", "A standard C-style output", "A type of variable"],
      answer: "The standard character output stream",
    },
    {
      id: 2,
      question: "What is a major advantage of `std::string` over C-style character arrays?",
      options: ["It's faster for all operations", "It automatically manages its own memory", "It can only hold ASCII characters", "It is statically sized"],
      answer: "It automatically manages its own memory",
    },
    {
      id: 3,
      question: "What is 'function overloading' in C++?",
      options: ["A function that is too slow", "Defining multiple functions with the same name but different parameters", "A function that has a memory leak", "Defining a function that calls itself"],
      answer: "Defining multiple functions with the same name but different parameters",
    },
    {
      id: 4,
      question: "What is the modern, preferred way to handle a dynamic collection of items in C++?",
      options: ["A C-style array", "A pointer to a block of memory", "A `std::vector`", "A `struct`"],
      answer: "A `std::vector`",
    },
    {
      id: 5,
      question: "What problem do smart pointers like `std::unique_ptr` help solve?",
      options: ["Slow program execution", "Difficult syntax", "Memory leaks by automating memory deallocation", "Network latency"],
      answer: "Memory leaks by automating memory deallocation",
    },
    {
      id: 6,
      question: "In C++ classes, what is the purpose of the `private` keyword?",
      options: ["To declare variables that can only be used by one person", "To hide implementation details and protect data", "To make methods run faster", "To indicate the class cannot be inherited"],
      answer: "To hide implementation details and protect data",
    },
    {
      id: 7,
      question: "Which C++ header is required for file I/O operations like `std::ofstream`?",
      options: ["<iostream>", "<fstream>", "<string>", "<vector>"],
      answer: "<fstream>",
    },
    {
      id: 8,
      question: "What is the primary function of the Standard Template Library (STL)?",
      options: ["To provide a standard for C++ syntax", "To provide a set of common, efficient data structures and algorithms", "To create graphical user interfaces", "To handle network connections"],
      answer: "To provide a set of common, efficient data structures and algorithms",
    },
    {
      id: 9,
      question: "How do you start a new thread of execution in modern C++?",
      options: ["By using `fork()`", "By creating an instance of `std::thread`", "By calling `pthread_create()`", "By using a special macro"],
      answer: "By creating an instance of `std::thread`",
    },
    {
      id: 10,
      question: "What do templates allow you to do in C++?",
      options: ["Create website templates", "Write generic code that works with any data type", "Design UI layouts", "Automatically format your code"],
      answer: "Write generic code that works with any data type",
    },
  ],
  python: [
    {
      id: 1,
      question: "What does it mean that Python is 'dynamically typed'?",
      options: ["You must declare the type of a variable", "The type of a variable is checked at runtime and can change", "Python code is very dynamic and exciting", "Variables are immutable"],
      answer: "The type of a variable is checked at runtime and can change",
    },
    {
      id: 2,
      question: "What is the output of the code `print(2 ** 3)`?",
      options: ["6", "5", "8", "9"],
      answer: "8",
    },
    {
      id: 3,
      question: "In Python, what is the key difference between a list and a tuple?",
      options: ["Lists are ordered, tuples are not", "Lists can hold integers, tuples can only hold strings", "Lists are mutable, while tuples are immutable", "Lists use `()` and tuples use `[]`"],
      answer: "Lists are mutable, while tuples are immutable",
    },
    {
      id: 4,
      question: "How do you get the number of items in a list named `my_list`?",
      options: ["my_list.size()", "my_list.count", "length(my_list)", "len(my_list)"],
      answer: "len(my_list)",
    },
    {
      id: 5,
      question: "What is a dictionary in Python used for?",
      options: ["Storing a sequence of ordered items", "Storing a collection of key-value pairs", "Defining words for a spellchecker", "Storing only unique items"],
      answer: "Storing a collection of key-value pairs",
    },
    {
      id: 6,
      question: "In Python classes, what is the name of the special method that acts as a constructor?",
      options: ["constructor()", "__init__()", "initialize()", "start()"],
      answer: "__init__()",
    },
    {
      id: 7,
      question: "What is the purpose of the `with open(...)` statement when working with files?",
      options: ["It automatically closes the file when the block is exited", "It opens the file in a special secure mode", "It makes the file read-only", "It allows other programs to access the file"],
      answer: "It automatically closes the file when the block is exited",
    },
    {
      id: 8,
      question: "What does a list comprehension like `[x*2 for x in range(5)]` create?",
      options: ["A list of numbers from 0 to 4", "An error", "A list containing [0, 2, 4, 6, 8]", "A list containing [2, 4, 6, 8, 10]"],
      answer: "A list containing [0, 2, 4, 6, 8]",
    },
    {
      id: 9,
      question: "If `a = [1,2]` and you then run `b = a`, what happens when you run `b.append(3)`?",
      options: ["`a` remains `[1,2]` and `b` becomes `[1,2,3]`", "`a` becomes `[1,2,3]` and `b` becomes `[1,2,3]`", "It causes an error", "`a` becomes `[1,2]` and `b` becomes `[3]`"],
      answer: "`a` becomes `[1,2,3]` and `b` becomes `[1,2,3]`",
    },
    {
      id: 10,
      question: "What is threading in Python best used for?",
      options: ["CPU-bound tasks that require heavy calculations", "I/O-bound tasks where the program waits for external resources", "Running code on multiple CPU cores in parallel", "Replacing all `for` loops"],
      answer: "I/O-bound tasks where the program waits for external resources",
    },
  ],
  ruby: [
    {
      id: 1,
      question: "In Ruby, what is a key feature of the `puts` method?",
      options: ["It only prints numbers", "It automatically adds a newline character after its output", "It can only be used once in a program", "It returns the length of the string"],
      answer: "It automatically adds a newline character after its output",
    },
    {
      id: 2,
      question: "Which of the following is the convention for local variable names in Ruby?",
      options: ["camelCase", "PascalCase", "snake_case", "kebab-case"],
      answer: "snake_case",
    },
    {
      id: 3,
      question: "What does the `unless` keyword do in Ruby?",
      options: ["It's a typo for 'if'", "It executes its code block only if the condition is false", "It creates an infinite loop", "It defines a new variable"],
      answer: "It executes its code block only if the condition is false",
    },
    {
      id: 4,
      question: "What is the most idiomatic way to loop a specific number of times in Ruby?",
      options: ["A `for` loop with a counter", "A `while` loop", "The `.times` iterator method", "A recursive function"],
      answer: "The `.times` iterator method",
    },
    {
      id: 5,
      question: "What does 'implicit return' mean in a Ruby method?",
      options: ["Methods cannot return values", "You must use the `return` keyword", "The value of the last evaluated expression is automatically returned", "The method returns `nil` by default"],
      answer: "The value of the last evaluated expression is automatically returned",
    },
    {
      id: 6,
      question: "In Ruby, what is a `Hash`?",
      options: ["A collection of ordered, indexed items", "A collection of unique items", "A collection of key-value pairs", "A special type of string"],
      answer: "A collection of key-value pairs",
    },
    {
      id: 7,
      question: "In a Ruby class, what is the name of the method that acts as the constructor?",
      options: ["__init__", "constructor", "initialize", "new"],
      answer: "initialize",
    },
    {
      id: 8,
      question: "What is the purpose of the `Enumerable` module in Ruby?",
      options: ["To count the number of variables in a program", "To provide powerful methods for searching, sorting, and iterating over collections", "To handle network errors", "To define class inheritance"],
      answer: "To provide powerful methods for searching, sorting, and iterating over collections",
    },
    {
      id: 9,
      question: "What is a 'block' in Ruby?",
      options: ["A type of variable", "A chunk of code that can be passed to a method", "An error in the program", "A way to comment out code"],
      answer: "A chunk of code that can be passed to a method",
    },
    {
      id: 10,
      question: "If `str_a = \"hello\"` and `str_b = str_a`, what happens if you run `str_b.upcase!`?",
      options: ["Only `str_b` becomes 'HELLO'", "`str_a` and `str_b` both become 'HELLO'", "It causes an error", "`str_a` remains 'hello'"],
      answer: "`str_a` and `str_b` both become 'HELLO'",
    },
  ],
  rust: [
      {
        id: 1,
        question: "In Rust, variables declared with `let` are what by default?",
        options: ["Mutable", "Global", "Immutable", "Type-inferred"],
        answer: "Immutable",
      },
      {
        id: 2,
        question: "What is a key characteristic of an `if` statement in Rust?",
        options: ["The condition can be an integer", "It is an expression that can return a value", "It does not need curly braces", "It must have an `else` block"],
        answer: "It is an expression that can return a value",
      },
      {
        id: 3,
        question: "What is the most common and safe way to loop over a collection in Rust?",
        options: ["A C-style `for` loop with an index", "A `while` loop", "An infinite `loop` with a break condition", "A `for...in` loop"],
        answer: "A `for...in` loop",
      },
      {
        id: 4,
        question: "How is an implicit return value written in a Rust function?",
        options: ["With the `return` keyword", "It's not possible", "As the last expression in the function without a semicolon", "By assigning to a special `ret` variable"],
        answer: "As the last expression in the function without a semicolon",
      },
      {
        id: 5,
        question: "What is the core principle of Rust's ownership system?",
        options: ["Every value can have multiple owners", "Every value has a single owner, and when the owner goes out of scope, the value is dropped", "Memory is managed by a garbage collector", "You must manually free all memory"],
        answer: "Every value has a single owner, and when the owner goes out of scope, the value is dropped",
      },
      {
        id: 6,
        question: "What does it mean to 'borrow' a value in Rust?",
        options: ["To copy the value", "To create a reference (`&`) to the value without taking ownership", "To permanently move the value", "To convert the value to a pointer"],
        answer: "To create a reference (`&`) to the value without taking ownership",
      },
      {
        id: 7,
        question: "In Rust, how do you define methods for a `struct`?",
        options: ["Inside the struct definition", "In a separate `class` block", "In an `impl` (implementation) block", "As global functions"],
        answer: "In an `impl` (implementation) block",
      },
      {
        id: 8,
        question: "What is the purpose of the `Result<T, E>` enum in Rust?",
        options: ["To store the result of a mathematical calculation", "To handle operations that might fail, returning either `Ok(T)` or `Err(E)`", "To compare two values", "To create a list of results"],
        answer: "To handle operations that might fail, returning either `Ok(T)` or `Err(E)`",
      },
      {
        id: 9,
        question: "What is a key feature of iterators in Rust?",
        options: ["They are 'eager' and compute all values at once", "They are 'lazy' and don't do any work until consumed", "They can only be used on arrays", "They are unsafe and rarely used"],
        answer: "They are 'lazy' and don't do any work until consumed",
      },
      {
        id: 10,
        question: "What is the primary benefit of Rust's ownership and borrowing rules?",
        options: ["They make code faster to write", "They guarantee memory safety and prevent data races at compile time", "They simplify web development", "They allow for dynamic typing"],
        answer: "They guarantee memory safety and prevent data races at compile time",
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
