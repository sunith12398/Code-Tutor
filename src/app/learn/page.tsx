
"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Copy, Settings, RefreshCw } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const lessons = {
  "C++": {
    Variables: `
#include <iostream>

int main() {
  // Declare and initialize an integer variable
  int age = 25;
  
  // Declare and initialize a double variable
  double weight = 68.5;
  
  // Declare and initialize a character variable
  char initial = 'A';
  
  // Declare and initialize a boolean variable
  bool isStudent = true;
  
  std::cout << "Age: " << age << std::endl;
  return 0;
}`,
    "Data Types": `
#include <iostream>
#include <string>

int main() {
  int integerVar = 10;
  double doubleVar = 3.14;
  char charVar = 'X';
  bool boolVar = false;
  std::string stringVar = "Hello, C++!";
  
  std::cout << "Integer: " << integerVar << std::endl;
  return 0;
}`,
    Conditionals: `
#include <iostream>

int main() {
  int number = 10;
  
  if (number > 0) {
    std::cout << "The number is positive." << std::endl;
  } else if (number < 0) {
    std::cout << "The number is negative." << std::endl;
  } else {
    std::cout << "The number is zero." << std::endl;
  }
  
  return 0;
}`,
  },
  Python: {
    Syntax: `
# Python uses indentation to define code blocks
x = 5
if x > 0:
  print("x is positive")
else:
  print("x is not positive")
`,
    Variables: `
# Variables are created when you assign a value to it
name = "Alex"
age = 22
is_active = True

print("Name:", name)
print("Age:", age)
`,
    Comments: `
# This is a single-line comment in Python

"""
This is a
multi-line comment
or docstring.
"""
print("Hello, World!") # This is an inline comment
`,
  },
  Rust: {
    Variables: `
fn main() {
    // Variables are immutable by default
    let x = 5;
    println!("The value of x is: {}", x);

    // Use \`mut\` to make a variable mutable
    let mut y = 10;
    println!("The initial value of y is: {}", y);
    y = 20;
    println!("The new value of y is: {}", y);
}`,
    "Control Flow": `
fn main() {
    let number = 3;

    if number < 5 {
        println!("condition was true");
    } else {
        println!("condition was false");
    }
}`,
  },
};

type Language = keyof typeof lessons;
type Topic = keyof (typeof lessons)[Language];

export default function LearnPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("C++");
  const [selectedTopic, setSelectedTopic] = useState<Topic>("Variables");
  const [message, setMessage] = useState("");

  const handleLessonClick = (lang: Language, topic: Topic) => {
    setSelectedLanguage(lang);
    setSelectedTopic(topic);
  };
  
  const code = lessons[selectedLanguage]?.[selectedTopic] ?? "Select a lesson to see the code.";


  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Header />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 p-4">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col gap-4">
          <Card className="h-full overflow-hidden">
            <CardHeader>
              <CardTitle>Lessons</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
                <Accordion type="multiple" defaultValue={["item-C++"]} className="w-full">
                {Object.keys(lessons).map((lang) => (
                    <AccordionItem value={`item-${lang}`} key={lang}>
                    <AccordionTrigger className="font-semibold px-4">{lang}</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-col gap-1 p-2">
                        {(Object.keys(lessons[lang as Language]) as Topic[]).map((topic) => (
                            <Button
                            key={topic}
                            variant={selectedLanguage === lang && selectedTopic === topic ? "secondary" : "ghost"}
                            className="justify-start"
                            onClick={() => handleLessonClick(lang as Language, topic)}
                            >
                            {topic}
                            </Button>
                        ))}
                        </div>
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <main className="flex flex-col gap-4">
          <Card className="flex-1 flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{selectedLanguage} - {selectedTopic}</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon"><RefreshCw className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon"><Copy className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon"><Settings className="h-4 w-4" /></Button>
                <Button>Submit</Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative">
              <pre className="bg-[#282c34] text-white p-4 h-full overflow-auto rounded-b-lg">
                <code className="font-code text-sm">
                  {code.trim()}
                </code>
              </pre>
            </CardContent>
          </Card>
          
          <Card>
             <CardContent className="p-4">
                <div className="relative">
                    <Textarea
                        placeholder="Ask Anything..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="pr-12 bg-background"
                        rows={2}
                    />
                    <Button
                        type="submit"
                        size="icon"
                        className="absolute top-1/2 right-2 -translate-y-1/2 h-8 w-8"
                        disabled={!message.trim()}
                    >
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
             </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
