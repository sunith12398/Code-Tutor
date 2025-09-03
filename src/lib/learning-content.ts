
export const languageData = {
  c: { name: 'C' },
  python: { name: 'Python' },
  cpp: { name: 'C++' },
  ruby: { name: 'Ruby' },
  rust: { name: 'Rust' },
};

export type LanguageKey = keyof typeof languageData;
export type Topic = { title: string; description: string; slug: string };

export const topicsData: { [key: string]: Topic[] } = {
  beginner: [
    { title: 'Hello, World!', description: 'The classic first program.', slug: 'hello-world' },
    { title: 'Variables & Data Types', description: 'Storing and using data.', slug: 'variables-data-types' },
    { title: 'Operators', description: 'Performing calculations.', slug: 'operators' },
    { title: 'Conditional Statements', description: 'Making decisions in code.', slug: 'conditional-statements' },
  ],
  intermediate: [
    { title: 'Loops', description: 'Repeating actions.', slug: 'loops' },
    { title: 'Functions', description: 'Organizing code into blocks.', slug: 'functions' },
    { title: 'Arrays & Lists', description: 'Working with collections.', slug: 'arrays-lists' },
    { title: 'Strings', description: 'Manipulating text.', slug: 'strings' },
  ],
  advanced: [
    { title: 'Pointers & Memory', description: 'Understanding memory.', slug: 'pointers-memory' },
    { title: 'Object-Oriented Programming', description: 'Modeling real-world objects.', slug: 'object-oriented-programming' },
    { title: 'File I/O', description: 'Reading from and writing to files.', slug: 'file-io' },
    { title: 'Data Structures', description: 'Advanced data organization.', slug: 'data-structures' },
  ],
  expert: [
    { title: 'Algorithms', description: 'Solving complex problems.', slug: 'algorithms' },
    { title: 'Concurrency', description: 'Running tasks in parallel.', slug: 'concurrency' },
    { title: 'Networking', description: 'Communicating over networks.', slug: 'networking' },
    { title: 'Advanced Language Features', description: 'Mastering the language.', slug: 'advanced-language-features' },
  ],
};

type LearningContent = {
  [lang in LanguageKey]: {
    [topicSlug: string]: {
      title: string;
      explanation: string;
      example: string;
    }
  }
};

export const learningContent: LearningContent = {
  c: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: `The "Hello, World!" program is a classic tradition in computer programming. It's often the very first program a developer writes in a new language. Its purpose is simple: to print the phrase "Hello, World!" to the screen.

In C, this is done using the Standard Input/Output library, which is included using '#include <stdio.h>'. The 'printf' function is the key component; it "prints" the text inside the quotation marks to your console. The '\\n' is a special character that means "new line", which moves the cursor down for any subsequent output.`,
      example: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `A variable is a name given to a storage area that our programs can manipulate. Think of it as a labeled box where you can store information. Each variable in C has a specific type, which determines the size and layout of the variable's memory.

Common data types include 'int' for integers (whole numbers), 'float' for single-precision floating-point numbers (decimals), 'double' for double-precision decimals, and 'char' for a single character. You must declare a variable's type before you can use it.`,
      example: `#include <stdio.h>

int main() {
    int age = 30;
    float price = 19.99;
    char grade = 'A';

    printf("Age: %d\\n", age);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);

    return 0;
}`,
    },
    'operators': {
        title: 'Operators',
        explanation: `Operators are symbols that tell the compiler to perform specific mathematical or logical manipulations. C has a rich set of built-in operators.

Arithmetic operators include +, -, *, /, and % (modulus, which gives the remainder of a division). Relational operators (==, !=, >, <, >=, <=) are used to compare values and result in true (1) or false (0). Logical operators (&& for AND, || for OR, ! for NOT) are used to combine or invert boolean conditions.`,
        example: `#include <stdio.h>

int main() {
    int a = 10, b = 4;
    
    // Arithmetic
    printf("a + b = %d\\n", a + b);
    printf("a %% b = %d\\n", a % b);

    // Relational
    printf("Is a > b? %d\\n", a > b);

    // Logical
    int sunny = 1; // true
    int warm = 0; // false
    printf("Beach day? %d\\n", sunny && warm);

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional statements allow your program to execute certain blocks of code only if a specific condition is met. The most common conditional statement is 'if-else'.

The 'if' statement checks a condition. If the condition is true, the code inside its block is executed. You can optionally add an 'else if' block to check another condition if the first was false, and an 'else' block that runs if none of the preceding conditions were true. This allows for complex decision-making in your code.`,
        example: `#include <stdio.h>

int main() {
    int score = 85;

    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 80) {
        printf("Grade: B\\n");
    } else {
        printf("Grade: C or lower\\n");
    }

    return 0;
}`
    },
    'loops': {
        title: 'Loops',
        explanation: `Loops are used to execute a block of code repeatedly. There are three main types of loops in C: 'for', 'while', and 'do-while'.

A 'for' loop is ideal when you know exactly how many times you want to loop. A 'while' loop continues as long as a condition remains true, which is useful when the number of iterations is not known beforehand. A 'do-while' loop is similar to a 'while' loop, but it guarantees that the code block will be executed at least once.`,
        example: `#include <stdio.h>

int main() {
    printf("For loop:\\n");
    for (int i = 0; i < 3; i++) {
        printf("i = %d\\n", i);
    }

    printf("\\nWhile loop:\\n");
    int j = 0;
    while (j < 3) {
        printf("j = %d\\n", j);
        j++;
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: `A function is a block of code that performs a specific task. Functions help break our program into smaller, modular chunks, making it more organized, reusable, and easier to debug.

A function declaration tells the compiler about a function's name, return type, and parameters. A function definition provides the actual body of the function. You can 'call' a function from anywhere in your program to execute its code.`,
        example: `#include <stdio.h>

// Function declaration
int add(int a, int b);

int main() {
    int result = add(5, 3); // Function call
    printf("The result is: %d\\n", result);
    return 0;
}

// Function definition
int add(int a, int b) {
    return a + b;
}`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: `An array is a data structure that can store a fixed-size sequential collection of elements of the same type. Think of it as a row of numbered boxes, where each box holds the same kind of item.

You declare an array by specifying the type of its elements and the number of elements it will hold. You can access individual elements using an index, starting from 0 for the first element.`,
        example: `#include <stdio.h>

int main() {
    // Declare an array of 5 integers
    int numbers[5] = {10, 20, 30, 40, 50};

    // Access and print the third element (index 2)
    printf("The third element is: %d\\n", numbers[2]);

    // Change the first element
    numbers[0] = 5;
    printf("The first element is now: %d\\n", numbers[0]);

    return 0;
}`
    },
    'strings': {
      title: 'Strings',
      explanation: `In C, a string is not a built-in data type. Instead, it is represented as an array of characters, ending with a special 'null' character ('\\0'). This null character marks the end of the string.

The '<string.h>' header file provides many useful functions for manipulating strings, such as 'strcpy' to copy a string, 'strcat' to concatenate (join) two strings, and 'strlen' to get the length of a string.`,
      example: `#include <stdio.h>
#include <string.h>

int main() {
    char greeting[20] = "Hello, ";
    char name[] = "World!";

    // Concatenate name to greeting
    strcat(greeting, name);

    printf("%s\\n", greeting);
    printf("Length of string: %zu\\n", strlen(greeting));
    
    return 0;
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: `A pointer is a special variable that stores the memory address of another variable. Instead of holding a value (like an 'int' or 'char'), it "points" to the location in memory where a value is stored.

Pointers are one of the most powerful and complex features of C. They are used for managing memory, creating complex data structures, and passing variables to functions by reference. The '&' operator gets the address of a variable, and the '*' operator (the dereference operator) gets the value at the address a pointer is holding.`,
        example: `#include <stdio.h>

int main() {
    int age = 30;
    int *pAge = &age; // pAge is a pointer to an integer

    printf("Address of age: %p\\n", &age);
    printf("Value in pAge: %p\\n", pAge);
    printf("Value at the address pAge points to: %d\\n", *pAge);
    
    return 0;
}`
    },
    'object-oriented-programming': {
      title: 'Object-Oriented Concepts in C',
      explanation: `C is a procedural programming language and does not have built-in support for classes and objects like C++ or Python. However, you can simulate object-oriented principles using 'structs' and function pointers.

A 'struct' allows you to group different data types together into a single unit, similar to the data members of a class. You can then create functions that operate on these structs, mimicking methods. Function pointers can even be included within structs to simulate polymorphism. This is an advanced technique used to write C in an object-oriented style.`,
      example: `#include <stdio.h>
#include <stdlib.h>

// Define a 'class' using a struct
typedef struct {
    int x;
    int y;
} Point;

// A 'method' for the Point 'class'
void movePoint(Point *p, int dx, int dy) {
    p->x += dx;
    p->y += dy;
}

int main() {
    // Create an 'object'
    Point *myPoint = (Point*)malloc(sizeof(Point));
    myPoint->x = 10;
    myPoint->y = 20;

    printf("Original Point: (%d, %d)\\n", myPoint->x, myPoint->y);
    movePoint(myPoint, 5, -5);
    printf("Moved Point: (%d, %d)\\n", myPoint->x, myPoint->y);
    
    free(myPoint);
    return 0;
}`
    },
    'file-io': {
      title: 'File I/O',
      explanation: `File I/O (Input/Output) in C allows your program to interact with files on your computer. You can read data from files and write data to them. This is essential for storing data permanently.

The process involves using a 'FILE' pointer. First, you open a file using 'fopen()', specifying the file path and the mode ('r' for read, 'w' for write, 'a' for append). You can then use functions like 'fprintf()' to write to the file or 'fscanf()' to read from it. Finally, it's crucial to close the file using 'fclose()' to save changes and free up resources.`,
      example: `#include <stdio.h>

int main() {
    FILE *pFile;

    // Write to a file
    pFile = fopen("example.txt", "w");
    if (pFile != NULL) {
        fprintf(pFile, "Hello from C!\\n");
        fclose(pFile);
        printf("Wrote to file successfully.\\n");
    } else {
        printf("Error opening file for writing.\\n");
        return 1;
    }

    // Read from the same file
    char content[100];
    pFile = fopen("example.txt", "r");
    if (pFile != NULL) {
        if (fgets(content, 100, pFile) != NULL) {
            printf("Read from file: %s", content);
        }
        fclose(pFile);
    } else {
        printf("Error opening file for reading.\\n");
        return 1;
    }

    return 0;
}`
    },
    'data-structures': {
      title: 'Data Structures (Structs)',
      explanation: `A data structure is a way of organizing and storing data so that it can be accessed and worked with efficiently. In C, one of the primary tools for creating custom data structures is the 'struct'.

A 'struct' (or structure) is a collection of variables (can be of different types) under a single name. This allows you to group related data together. For example, you could create a 'Student' struct that contains a 'char' array for their name, an 'int' for their ID, and a 'float' for their GPA. This is the foundation for creating more complex structures like linked lists or trees.`,
      example: `#include <stdio.h>
#include <string.h>

struct Student {
    char name[50];
    int studentID;
    float gpa;
};

int main() {
    struct Student student1;

    strcpy(student1.name, "John Doe");
    student1.studentID = 12345;
    student1.gpa = 3.8;

    printf("Student Name: %s\\n", student1.name);
    printf("Student ID: %d\\n", student1.studentID);
    printf("Student GPA: %.2f\\n", student1.gpa);

    return 0;
}`
    },
    'algorithms': {
        title: 'Algorithms (Sorting)',
        explanation: `An algorithm is a step-by-step procedure for calculations. Algorithms are at the heart of computer science, used for sorting data, searching for items, and solving complex problems.

A simple but fundamental sorting algorithm is the Bubble Sort. It repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted. While not the most efficient for large lists, its simplicity makes it a great starting point for understanding sorting algorithms.`,
        example: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    int i, j, temp;
    for (i = 0; i < n-1; i++) {
        for (j = 0; j < n-i-1; j++) {
            if (arr[j] > arr[j+1]) {
                temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22};
    int n = sizeof(arr)/sizeof(arr[0]);
    bubbleSort(arr, n);
    printf("Sorted array: \\n");
    for (int i=0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency',
        explanation: `Concurrency in C is typically handled at the operating system level using threads. C itself doesn't have built-in keywords for concurrency like some modern languages. The standard library for threading is POSIX Threads, or Pthreads.

A thread is the smallest sequence of programmed instructions that can be managed independently by a scheduler. Using threads, a single program can perform multiple tasks at the same time. This is useful for tasks like handling network requests while keeping a user interface responsive. This is a very advanced topic that involves careful management of shared data to avoid race conditions.`,
        example: `#include <stdio.h>
#include <pthread.h> // You need to link with -lpthread when compiling

void *printMessage(void *ptr) {
    char *message;
    message = (char *) ptr;
    printf("%s \\n", message);
    return NULL;
}

int main() {
    pthread_t thread1, thread2;
    char *message1 = "Hello from Thread 1";
    char *message2 = "Hello from Thread 2";

    pthread_create(&thread1, NULL, printMessage, (void*) message1);
    pthread_create(&thread2, NULL, printMessage, (void*) message2);

    // Wait for threads to finish
    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);

    printf("Threads have finished.\\n");
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Sockets)',
        explanation: `Networking in C is done using sockets. A socket is an endpoint for sending or receiving data across a computer network. The C socket API (often Berkeley sockets or Winsock on Windows) provides functions to create sockets, connect to other computers, listen for connections, and exchange data.

Socket programming is a low-level and complex topic. It involves understanding concepts like IP addresses, ports, and protocols like TCP (for reliable connections) and UDP (for fast, connectionless data transfer). The example shows a very basic client connecting to a server (which is not shown).`,
        example: `// NOTE: This is a simplified client example and requires a server to connect to.
// It may not compile without specific socket libraries depending on the OS.
#include <stdio.h>
#include <sys/socket.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#define PORT 8080

int main() {
    int sock = 0;
    struct sockaddr_in serv_addr;
    char *hello = "Hello from client";
    char buffer[1024] = {0};

    if ((sock = socket(AF_INET, SOCK_STREAM, 0)) < 0) {
        printf("\\n Socket creation error \\n");
        return -1;
    }

    serv_addr.sin_family = AF_INET;
    serv_addr.sin_port = htons(PORT);
    
    // Convert IPv4 and IPv6 addresses from text to binary form
    if(inet_pton(AF_INET, "127.0.0.1", &serv_addr.sin_addr)<=0) {
        printf("\\nInvalid address/ Address not supported \\n");
        return -1;
    }

    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof(serv_addr)) < 0) {
        printf("\\nConnection Failed \\n");
        return -1;
    }
    send(sock , hello , strlen(hello) , 0 );
    printf("Hello message sent\\n");
    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Macros)',
        explanation: `The C preprocessor is a powerful tool that processes your source code before it is compiled. One of its most well-known features is the macro, created with '#define'.

Macros allow you to define constants or create function-like replacements. For example, you can define a constant for PI, or create a macro that calculates the square of a number. While powerful, macros can be tricky because they are simple text replacements. This can lead to unexpected behavior if not used carefully, especially with complex expressions as arguments.`,
        example: `#include <stdio.h>

// Macro for a constant
#define PI 3.14159

// Function-like macro
#define SQUARE(x) ((x) * (x))

int main() {
    int radius = 5;
    double area = PI * SQUARE(radius);
    printf("Area of circle with radius %d is %.2f\\n", radius, area);

    // Be careful with macros!
    // SQUARE(2+3) expands to ((2+3) * (2+3)) which is correct.
    // If it were defined as x*x, it would be 2+3*2+3 = 11, which is wrong!
    int result = SQUARE(2 + 3);
    printf("Result of SQUARE(2+3) is %d\\n", result);

    return 0;
}`
    },
  },
  python: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: `In Python, printing "Hello, World!" to the screen is famously straightforward. You use the built-in 'print()' function.

The 'print()' function takes one or more arguments and displays them on the console. The text you want to display, called a string, is placed inside the parentheses and enclosed in either single ('') or double ("") quotes. Python handles the rest for you, making it one of the easiest languages to start with.`,
      example: `# This is a comment in Python
print("Hello, World!")`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `A variable in Python is like a label you stick on a value. You create a variable by giving it a name and using the equals sign (=) to assign it a value. Python is dynamically typed, which means you don't have to declare the variable's type beforehand. Python figures it out automatically.

Common data types include strings ('str') for text, integers ('int') for whole numbers, floats ('float') for decimal numbers, and booleans ('bool') for True/False values. You can check a variable's type using the 'type()' function.`,
      example: `name = "Alice"
age = 30
price = 19.99
is_student = True

print(name)
print(age)
print(f"The price is \${price}") # An f-string lets you embed variables
print(f"Is a student? {is_student}")`,
    },
     'operators': {
        title: 'Operators',
        explanation: `Operators are special symbols in Python that carry out arithmetic or logical computation. The value that the operator operates on is called the operand.

Common operators include arithmetic operators (+, -, *, /, %, ** for exponent), comparison operators (==, !=, >, <, >=, <=) which compare values and return a Boolean, and logical operators (and, or, not) used to combine conditional statements.`,
        example: `a = 10
b = 3

# Arithmetic
print(f"a + b = {a + b}")
print(f"a ** b = {a ** b}") # 10 to the power of 3

# Comparison
print(f"Is a > b? {a > b}")

# Logical
is_sunny = True
is_warm = False
print(f"Beach day? {is_sunny and is_warm}")`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional statements allow your program to execute different actions based on certain conditions. In Python, this is achieved using 'if', 'elif' (else if), and 'else' statements.

The program evaluates the condition in the 'if' statement. If it's True, the indented code block below it is executed. If it's False, it moves to the next 'elif' condition, and so on. The 'else' block runs if none of the preceding conditions are met. Indentation (whitespace at the beginning of a line) is crucial in Python; it's how you define code blocks.`,
        example: `age = 19

if age < 13:
    print("You are a child.")
elif age < 20:
    print("You are a teenager.")
else:
    print("You are an adult.")`
    },
    'loops': {
        title: 'Loops',
        explanation: `Loops are used to execute a block of code repeatedly. The two main types of loops in Python are 'for' and 'while'.

A 'for' loop is used for iterating over a sequence (that is either a list, a tuple, a dictionary, a set, or a string). This is less like the 'for' keyword in other programming languages, and works more like an iterator method. A 'while' loop repeats as long as a certain boolean condition is met.`,
        example: `# For loop over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

print("-" * 10)

# While loop
count = 0
while count < 3:
    print(f"Count is {count}")
    count += 1`
    },
    'functions': {
        title: 'Functions',
        explanation: `A function is a block of organized, reusable code that is used to perform a single, related action. Functions provide better modularity for your application and a high degree of code reusing.

You define a function using the 'def' keyword, followed by the function name and parentheses. You can pass data, known as parameters, into a function. A function can also return data as a result using the 'return' keyword.`,
        example: `def greet(name):
    """This function greets the person passed in as a parameter."""
    return f"Hello, {name}!"

# Call the function
message = greet("Alice")
print(message)

message_bob = greet("Bob")
print(message_bob)`
    },
    'arrays-lists': {
        title: 'Lists',
        explanation: `In Python, the most common equivalent to an array is a 'list'. A list is a collection which is ordered and changeable. This means you can add, remove, and change items after the list has been created. Lists are written with square brackets.

List items are indexed, the first item has index [0], the second item has index [1] etc. You can access elements, or a range of elements (called slicing), using these indices.`,
        example: `# Create a list
my_list = ["apple", "banana", "cherry"]

# Access the first item
print(f"First item: {my_list[0]}")

# Change an item
my_list[1] = "blueberry"
print(f"Modified list: {my_list}")

# Add an item to the end
my_list.append("orange")
print(f"Appended list: {my_list}")`
    },
    'strings': {
        title: 'Strings',
        explanation: `A string in Python is a sequence of characters. They are immutable, meaning they cannot be changed after they are created. Strings are created by enclosing characters in quotes. Python treats single quotes the same as double quotes.

Python has a rich set of built-in methods you can use on strings. For example, you can convert a string to uppercase with '.upper()', find the position of a substring with '.find()', or replace parts of a string with '.replace()'. F-strings (formatted string literals) are a modern and convenient way to embed expressions inside string literals.`,
        example: `my_string = "Hello, Python!"

# Get length
print(f"Length: {len(my_string)}")

# Convert to uppercase
print(f"Uppercase: {my_string.upper()}")

# Replace a part of the string
new_string = my_string.replace("Python", "World")
print(f"Replaced: {new_string}")

# Slicing
print(f"Slice: {my_string[7:13]}")`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Variables as References)',
        explanation: `Python does not have pointers in the same way C does. You don't directly manage memory addresses. Instead, Python variables are more like references or labels pointing to objects in memory.

When you assign a variable, you're making the name refer to an object. If you assign that variable to another variable (e.g., 'b = a'), both names now refer to the *same* object. For mutable objects like lists, changing the object through one variable will affect the other. For immutable objects like numbers or strings, an assignment to one variable will often create a new object, leaving the other variable pointing to the original. The 'id()' function can show you the memory address of the object a variable refers to.`,
        example: `# Mutable object (list)
list_a = [1, 2, 3]
list_b = list_a  # Both variables refer to the SAME list

list_b.append(4)

print(f"List A: {list_a}") # Changed through list_b
print(f"List B: {list_b}")
print(f"ID of A: {id(list_a)}, ID of B: {id(list_b)}") # They are the same

# Immutable object (integer)
num_a = 10
num_b = num_a

num_b = 20 # Python creates a NEW object for 20

print(f"Num A: {num_a}") # Unchanged
print(f"Num B: {num_b}")
print(f"ID of A: {id(num_a)}, ID of B: {id(num_b)}") # They are different`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `Python is an object-oriented programming language from the ground up. Everything in Python is an object. You can define your own custom objects using the 'class' keyword.

A class is like a blueprint for creating objects. It defines a set of attributes (data) and methods (functions) that the created objects will have. The '__init__()' method is a special method called a constructor, which is run when an object is created. 'self' is a parameter that refers to the instance of the class itself, allowing you to access its attributes and methods.`,
        example: `class Dog:
    # Constructor
    def __init__(self, name, age):
        self.name = name
        self.age = age

    # Method
    def bark(self):
        return "Woof!"

# Create an object (instance) of the Dog class
my_dog = Dog("Buddy", 3)

print(f"My dog's name is {my_dog.name}.")
print(f"He is {my_dog.age} years old.")
print(f"He says: {my_dog.bark()}")`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `File I/O in Python is a common task, and Python provides simple ways to handle it. The 'open()' function is used to get a file object. The 'with' statement is the recommended way to work with files, as it automatically handles closing the file for you, even if errors occur.

You can open a file in different modes: 'r' for reading (default), 'w' for writing (which will overwrite the file), and 'a' for appending (which adds to the end of the file). You can then use methods like '.read()' to get the content or '.write()' to put content into the file.`,
        example: `# Writing to a file
with open("example.txt", "w") as f:
    f.write("Hello from Python!\\n")
    f.write("This is a new line.\\n")

print("Wrote to file.")

# Reading from a file
with open("example.txt", "r") as f:
    content = f.read()
    print("Read from file:")
    print(content)`
    },
    'data-structures': {
        title: 'Data Structures (Dictionaries)',
        explanation: `Beyond lists, Python has several other powerful built-in data structures. One of the most important is the dictionary ('dict'). A dictionary is an unordered collection of key-value pairs.

Dictionaries are written with curly braces {}, and they have keys and values. Each key is unique and is used to access its corresponding value. This is extremely useful for storing data that is related, like the properties of a user. Other useful data structures include tuples (immutable lists) and sets (unordered collections of unique items).`,
        example: `# Creating a dictionary
student = {
    "name": "Alice",
    "student_id": 12345,
    "gpa": 3.9
}

# Accessing a value by its key
print(f"Student's name: {student['name']}")

# Adding a new key-value pair
student["major"] = "Computer Science"

# Printing the whole dictionary
print(student)`
    },
    'algorithms': {
        title: 'Algorithms (Searching)',
        explanation: `An algorithm is a set of instructions for accomplishing a task. Searching for an item in a collection is a common problem with many algorithmic solutions.

Linear Search is the most basic search algorithm. It sequentially checks each element of the list for the target value until a match is found or until all the elements have been searched. While simple, it's not efficient for large lists. For sorted lists, a much faster algorithm like Binary Search is preferred.`,
        example: `def linear_search(data_list, target):
    """Searches for a target in a list. Returns the index or None."""
    for i in range(len(data_list)):
        if data_list[i] == target:
            return i  # Found the target, return its index
    return None # Target not found

my_list = [10, 20, 80, 30, 60, 50]
target_value = 30

index = linear_search(my_list, target_value)

if index is not None:
    print(f"Found {target_value} at index {index}")
else:
    print(f"{target_value} not found in the list.")`
    },
    'concurrency': {
        title: 'Concurrency (Threading)',
        explanation: `Concurrency allows a program to handle multiple tasks at the same time. In Python, the 'threading' module is a common way to achieve this. A thread is a separate flow of execution.

This is useful for tasks that are "I/O-bound", like waiting for a network request or reading a large file. While one thread is waiting, the program can switch to another thread to do other work, making the application more responsive. It's important to note that due to Python's Global Interpreter Lock (GIL), threading in standard Python is best for I/O tasks, not for CPU-intensive parallel computing (for which the 'multiprocessing' module is better).`,
        example: `import threading
import time

def task(name, delay):
    print(f"Thread {name}: starting")
    time.sleep(delay)
    print(f"Thread {name}: finishing")

# Create threads
thread1 = threading.Thread(target=task, args=("A", 2))
thread2 = threading.Thread(target=task, args=("B", 1))

# Start threads
thread1.start()
thread2.start()

print("Main: All threads have been started.")

# Wait for all threads to complete
thread1.join()
thread2.join()

print("Main: All threads have finished.")`
    },
    'networking': {
        title: 'Networking (Requests)',
        explanation: `Python makes networking tasks, especially interacting with web services, incredibly easy thanks to powerful libraries. The 'requests' library is the de-facto standard for making HTTP requests.

With 'requests', you can easily get data from a web page or interact with a REST API. You can send GET requests to retrieve data, POST requests to submit data, and handle headers, cookies, and authentication with simple, readable code. Note: the 'requests' library is not part of the standard library and needs to be installed (e.g., 'pip install requests').`,
        example: `# Note: This requires the 'requests' library to be installed.
# pip install requests

import requests

try:
    # Make a GET request to a public API
    response = requests.get("https://api.publicapis.org/random")

    # Check if the request was successful (status code 200)
    response.raise_for_status()

    # Get the response data as JSON
    data = response.json()
    
    api_name = data['entries'][0]['API']
    print(f"Successfully fetched data. Random API found: {api_name}")

except requests.exceptions.RequestException as e:
    print(f"An error occurred: {e}")`
    },
    'advanced-language-features': {
        title: 'Advanced Features (List Comprehensions)',
        explanation: `Python offers many elegant and powerful features that can make your code more concise and readable, often described as "Pythonic". One of the most popular is the list comprehension.

A list comprehension provides a short syntax for creating a new list based on the values of an existing list. It consists of brackets containing an expression followed by a 'for' clause, then zero or more 'for' or 'if' clauses. They are often a more compact and faster alternative to using a standard 'for' loop to build a list.`,
        example: `# Traditional for loop to create a list of squares
squares_loop = []
for x in range(10):
    squares_loop.append(x**2)
print(f"Using a loop: {squares_loop}")

# Using a list comprehension for the same task
squares_comp = [x**2 for x in range(10)]
print(f"Using a comprehension: {squares_comp}")

# You can also add conditions
even_squares = [x**2 for x in range(10) if x % 2 == 0]
print(f"Even squares only: {even_squares}")`
    },
  },
  cpp: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: `C++ is a superset of C, so its "Hello, World!" program looks similar but uses the C++ standard library's stream-based input/output, found in the '<iostream>' header.

Instead of 'printf', C++ uses 'std::cout' (character output stream). The '<<' operator is the "stream insertion" operator, which sends the string "Hello, World!" to 'std::cout'. 'std::endl' is used to insert a newline character and flush the stream, ensuring the output appears immediately.`,
      example: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `Like in C, variables in C++ must be declared with a specific data type before they are used. This makes C++ a statically-typed language.

C++ supports all the basic data types from C, such as 'int', 'float', 'double', and 'char'. In addition, C++ introduces the 'bool' type for true/false values and the powerful 'std::string' class from the standard library, which makes working with text much easier and safer than C-style character arrays.`,
      example: `#include <iostream>
#include <string>

int main() {
    int age = 25;
    double price = 49.95;
    char grade = 'A';
    bool is_active = true;
    std::string name = "Alice";

    std::cout << "Name: " << name << std::endl;
    std::cout << "Age: " << age << std::endl;
    std::cout << "Is Active: " << is_active << std::endl;

    return 0;
}`,
    },
     'operators': {
        title: 'Operators',
        explanation: `C++ inherits most of its operators from C, including arithmetic (+, -, *, /, %), relational (==, !=, >, <), and logical (&&, ||, !) operators.

C++ also introduces some new operators and allows for 'operator overloading'. This powerful feature lets you define the behavior of operators for your own custom types (classes). For example, you could define the '+' operator to add two 'Vector' objects together. The stream insertion '<<' and extraction '>>' operators used with 'cout' and 'cin' are classic examples of overloaded operators.`,
        example: `#include <iostream>

int main() {
    int x = 20, y = 5;

    // Arithmetic
    std::cout << "x / y = " << (x / y) << std::endl;

    // Relational
    std::cout << "Is x == y? " << (x == y) << std::endl; // Prints 0 for false

    // Logical
    bool has_key = true;
    bool door_locked = true;
    std::cout << "Can open door? " << (has_key && !door_locked) << std::endl;

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional logic in C++ is identical to C, primarily using 'if', 'else if', and 'else' statements. These constructs allow the program to make decisions and execute different code paths based on the result of a conditional expression.

Additionally, C++ offers the 'switch' statement, which can be a cleaner alternative to a long series of 'if-else if' statements when you are checking a single variable against multiple constant values.`,
        example: `#include <iostream>

int main() {
    int number = 0;

    if (number > 0) {
        std::cout << "The number is positive." << std::endl;
    } else if (number < 0) {
        std::cout << "The number is negative." << std::endl;
    } else {
        std::cout << "The number is zero." << std::endl;
    }

    return 0;
}`
    },
    'loops': {
        title: 'Loops',
        explanation: `C++ supports the same loop structures as C: 'for', 'while', and 'do-while' loops. Their behavior is identical, allowing for code to be executed repeatedly based on a condition or a counter.

In addition to these, modern C++ introduced the range-based 'for' loop. This provides a much simpler and safer way to iterate over all elements in a container (like an array, vector, or string) without needing to manage indices manually.`,
        example: `#include <iostream>
#include <vector>
#include <string>

int main() {
    // Traditional for loop
    for (int i = 0; i < 3; ++i) {
        std::cout << "i = " << i << std::endl;
    }

    std::cout << "---" << std::endl;

    // Range-based for loop (modern C++)
    std::vector<std::string> names = {"Alice", "Bob", "Charlie"};
    for (const std::string &name : names) {
        std::cout << "Hello, " << name << std::endl;
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: `Functions in C++ work much like they do in C, serving as reusable blocks of code that perform a specific task. They improve code organization and reduce redundancy.

C++ enhances functions with several key features. One of the most important is 'function overloading', which allows you to define multiple functions with the same name, as long as their parameter lists are different (either by number of parameters or type of parameters). The compiler automatically chooses the correct version to call based on the arguments you provide.`,
        example: `#include <iostream>

// Overloaded functions
int add(int a, int b) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int main() {
    std::cout << "Adding integers: " << add(3, 4) << std::endl;
    std::cout << "Adding doubles: " << add(3.5, 4.2) << std::endl;
    return 0;
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: `C++ supports C-style fixed-size arrays, but the C++ Standard Template Library (STL) provides a much more powerful and flexible alternative: 'std::vector'.

A 'std::vector' is a dynamic array, meaning its size can grow or shrink as needed during program execution. It automatically manages its own memory, which helps prevent many common bugs found in C-style array management. Vectors provide useful methods like '.push_back()' to add an element to the end, '.size()' to get the current number of elements, and safe access to elements.`,
        example: `#include <iostream>
#include <vector>

int main() {
    // Create a vector of integers
    std::vector<int> numbers;

    // Add elements to the vector
    numbers.push_back(10);
    numbers.push_back(20);
    numbers.push_back(30);

    // Access an element
    std::cout << "The second element is: " << numbers[1] << std::endl;

    // Iterate over the vector
    for (int num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;

    return 0;
}`
    },
    'strings': {
        title: 'Strings',
        explanation: `While C++ still supports C-style null-terminated character arrays, the standard way to work with text is using the 'std::string' class, available by including the '<string>' header.

The 'std::string' class provides a much safer and more convenient way to handle strings. It manages its own memory, so you don't have to worry about buffer overflows. It also provides a rich set of member functions for operations like concatenation (+ operator), finding substrings, and getting the length.`,
        example: `#include <iostream>
#include <string>

int main() {
    std::string part1 = "Hello, ";
    std::string part2 = "C++ World!";

    // Concatenate strings
    std::string greeting = part1 + part2;

    std::cout << greeting << std::endl;
    std::cout << "Length: " << greeting.length() << std::endl;
    
    return 0;
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: `C++ retains the same low-level memory management capabilities as C, including pointers ('*') and references ('&'). Pointers work identically, storing memory addresses.

However, modern C++ strongly encourages the use of 'smart pointers' for managing dynamically allocated memory. Smart pointers, like 'std::unique_ptr' and 'std::shared_ptr', are objects that wrap a raw pointer. They automatically handle memory deallocation when the object goes out of scope, which significantly reduces the risk of memory leaks.`,
        example: `#include <iostream>
#include <memory> // For smart pointers

int main() {
    // Old C-style dynamic allocation (requires manual delete)
    // int* raw_ptr = new int(10);
    // delete raw_ptr;

    // Modern C++ using a smart pointer (RAII)
    // Memory is automatically freed when unique_ptr goes out of scope.
    std::unique_ptr<int> smart_ptr = std::make_unique<int>(20);

    std::cout << "Value from raw pointer (concept): 10" << std::endl;
    std::cout << "Value from smart pointer: " << *smart_ptr << std::endl;

    return 0; // No need to call delete, it's handled automatically!
}`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `C++ was designed with Object-Oriented Programming (OOP) as a core paradigm. OOP is based on the concept of "objects", which can contain data (attributes) and code (methods). The 'class' is the blueprint for creating these objects.

Key principles of OOP supported by C++ include Encapsulation (bundling data and methods, with access control using 'public' and 'private' keywords), Inheritance (creating new classes that reuse and extend existing ones), and Polymorphism (allowing objects of different classes to be treated through a common interface).`,
        example: `#include <iostream>
#include <string>

class Car {
private:
    std::string brand;

public:
    // Constructor
    Car(std::string b) {
        brand = b;
    }

    // Method
    void honk() {
        std::cout << brand << " says: Beep beep!" << std::endl;
    }
};

int main() {
    // Create an object of the Car class
    Car myCar("Toyota");
    myCar.honk();

    return 0;
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `C++ provides a stream-based approach to file I/O through the '<fstream>' header. This is a more object-oriented and type-safe way to handle files than C's 'FILE*' approach.

You use 'std::ofstream' to write to files (output file stream) and 'std::ifstream' to read from files (input file stream). These objects work just like 'std::cout' and 'std::cin', using the stream insertion '<<' and extraction '>>' operators, which makes file handling very intuitive.`,
        example: `#include <iostream>
#include <fstream>
#include <string>

int main() {
    // Writing to a file
    std::ofstream outFile("example.txt");
    if (outFile.is_open()) {
        outFile << "Hello from C++!" << std::endl;
        outFile << "This is a new line." << std::endl;
        outFile.close();
        std::cout << "Wrote to file." << std::endl;
    } else {
        std::cout << "Unable to open file for writing." << std::endl;
    }

    // Reading from a file
    std::string line;
    std::ifstream inFile("example.txt");
    if (inFile.is_open()) {
        std::cout << "Read from file:" << std::endl;
        while (getline(inFile, line)) {
            std::cout << line << std::endl;
        }
        inFile.close();
    } else {
        std::cout << "Unable to open file for reading." << std::endl;
    }

    return 0;
}`
    },
    'data-structures': {
        title: 'Data Structures (STL)',
        explanation: `C++ comes with the Standard Template Library (STL), a rich collection of powerful and efficient data structures and algorithms. This is a major advantage over C.

Besides 'std::vector', the STL provides 'std::map' (a key-value store, like a dictionary), 'std::set' (a collection of unique sorted items), 'std::list' (a doubly-linked list), 'std::stack', and 'std::queue'. These containers are templated, meaning they can store any data type, and they come with a suite of algorithms to operate on them.`,
        example: `#include <iostream>
#include <map>
#include <string>

int main() {
    // Create a map of string keys to integer values
    std::map<std::string, int> student_ages;

    // Add elements to the map
    student_ages["Alice"] = 20;
    student_ages["Bob"] = 22;
    student_ages.insert({"Charlie", 21});

    // Access a value
    std::cout << "Bob's age is: " << student_ages["Bob"] << std::endl;

    // Iterate over the map
    for (const auto& pair : student_ages) {
        std::cout << pair.first << " is " << pair.second << " years old." << std::endl;
    }

    return 0;
}`
    },
     'algorithms': {
        title: 'Algorithms (STL)',
        explanation: `The C++ Standard Template Library (STL) includes a comprehensive set of generic algorithms in the '<algorithm>' header. These algorithms are designed to work with any STL container (like vector, list, etc.) through iterators.

This provides a powerful, efficient, and reusable way to perform common operations. For example, 'std::sort' can sort any container, 'std::find' can search for an element, and 'std::transform' can apply a function to every element. Using these pre-built algorithms is almost always better than writing your own from scratch.`,
        example: `#include <iostream>
#include <vector>
#include <algorithm> // Required for std::sort

void printVector(const std::vector<int>& vec) {
    for (int num : vec) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
}

int main() {
    std::vector<int> nums = {64, 34, 25, 12, 22};
    
    std::cout << "Unsorted vector: ";
    printVector(nums);

    // Use the STL sort algorithm
    std::sort(nums.begin(), nums.end());

    std::cout << "Sorted vector:   ";
    printVector(nums);

    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency (std::thread)',
        explanation: `Modern C++ (since C++11) has built-in support for concurrency in its standard library through '<thread>'. This provides a portable, cross-platform way to create and manage threads, a significant improvement over relying on platform-specific APIs like Pthreads.

The 'std::thread' class allows you to create a new thread that executes a given function. The main program can then continue its work and later use the '.join()' method to wait for the thread to finish its execution. The library also provides tools like mutexes and condition variables to manage access to shared data safely.`,
        example: `#include <iostream>
#include <thread>
#include <chrono>

void task(std::string name) {
    std::cout << "Task " << name << " started." << std::endl;
    std::this_thread::sleep_for(std::chrono::seconds(1));
    std::cout << "Task " << name << " finished." << std::endl;
}

int main() {
    std::cout << "Main thread started." << std::endl;

    // Create and start two threads
    std::thread t1(task, "A");
    std::thread t2(task, "B");

    // Wait for the threads to complete
    t1.join();
    t2.join();

    std::cout << "Main thread finished." << std::endl;
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: `The C++ standard library does not include networking capabilities. To perform network programming in C++, developers typically use third-party libraries that provide a higher-level, more object-oriented abstraction over the low-level C-style socket APIs.

One of the most popular and respected libraries for this is Boost.Asio (which has also been the basis for a standardized networking proposal for C++). Asio provides a robust framework for asynchronous, high-performance network programming. Other libraries like 'cpp-httplib' offer simpler, header-only solutions specifically for creating HTTP clients and servers.`,
        example: `// NOTE: This is a conceptual example using a popular library, 'cpp-httplib'.
// It requires downloading the httplib.h header file to compile.

#include <iostream>
#include "httplib.h" // This is a third-party library header

int main() {
    // Create an HTTP client that connects to "www.example.com"
    httplib::Client cli("http://www.example.com");

    // Send a GET request to the "/" path
    if (auto res = cli.Get("/")) {
        // Check if the request was successful
        if (res->status == 200) {
            // Print the response body
            std::cout << "Successfully fetched page content." << std::endl;
            // std::cout << res->body << std::endl; // The body is very long
        } else {
            std::cout << "HTTP status code: " << res->status << std::endl;
        }
    } else {
        auto err = res.error();
        std::cout << "HTTP request failed: " << httplib::to_string(err) << std::endl;
    }

    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Templates)',
        explanation: `Templates are a cornerstone of C++'s power, enabling generic programming. They allow you to write functions and classes that can work with any data type. This avoids code duplication and is the foundation of the Standard Template Library (STL).

You define a template using the 'template <typename T>' syntax, where 'T' is a placeholder for a data type. When you use the function or class with a specific type (e.g., 'int' or 'std::string'), the compiler generates a version of that code specifically for that type. This provides the flexibility of generic code with the performance of type-specific code.`,
        example: `#include <iostream>
#include <string>

// A function template
template <typename T>
T get_max(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    int max_int = get_max(5, 10);
    double max_double = get_max(12.5, 9.8);
    std::string s1 = "hello";
    std::string s2 = "world";
    std::string max_string = get_max(s1, s2);

    std::cout << "Max int: " << max_int << std::endl;
    std::cout << "Max double: " << max_double << std::endl;
    std::cout << "Max string: " << max_string << std::endl;

    return 0;
}`
    },
  },
  ruby: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: `Ruby is known for its elegant and readable syntax. Printing "Hello, World!" is as simple as it gets. You use the 'puts' method.

'puts' stands for "put string". It prints the given string to the console and automatically adds a newline character at the end, which is very convenient. You can also use 'print', which does the same thing but without the automatic newline.`,
        example: `# puts will print the string with a newline
puts "Hello, World!"`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: `Ruby is a dynamically and strongly typed language. Like Python, you don't need to declare a variable's type. You simply assign a value to a name, and that's your variable. Everything in Ruby is an object, including numbers and strings.

Common types (classes) are 'String' for text, 'Integer' for whole numbers, 'Float' for decimals, and 'true'/'false' which are instances of 'TrueClass' and 'FalseClass'. Variable names in Ruby use 'snake_case' by convention (all lowercase with underscores).`,
        example: `first_name = "Jane"
user_age = 28
account_balance = 150.75
is_active = true

puts first_name
puts user_age
puts "Balance: #{account_balance}" # String interpolation
puts "Active? #{is_active}"`
    },
    'operators': {
        title: 'Operators',
        explanation: `In Ruby, most operators are actually methods in disguise. For example, when you write '5 + 3', you are actually calling the '+' method on the Integer object '5' with '3' as the argument. This allows operators to be redefined by classes.

Ruby supports the standard set of arithmetic (+, -, *, /, %, ** for exponent), comparison (==, !=, >, <), and logical (&&, ||, !) operators. It also has range operators (..) and (...) for creating sequences of numbers or characters.`,
        example: `num1 = 15
num2 = 4

# Arithmetic
puts "num1 / num2 = #{num1 / num2}" # Integer division
puts "num1 % num2 = #{num1 % num2}"

# Comparison
puts "Is num1 < num2? #{num1 < num2}"

# Logical
has_permission = true
is_logged_in = true
puts "Can access content? #{has_permission && is_logged_in}"`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional logic in Ruby is primarily handled with 'if', 'elsif', and 'else' statements. The structure is similar to other languages, but it is terminated with the 'end' keyword.

Ruby also offers modifier versions of conditionals, which can make simple checks more readable. For example, you can write 'puts "Success!" if status == 200'. Another useful conditional is the 'unless' statement, which is the opposite of 'if'—it executes code if the condition is false.`,
        example: `temperature = 25

if temperature > 30
  puts "It's hot outside."
elsif temperature > 20
  puts "It's a pleasant day."
else
  puts "It's a bit chilly."
end

# 'unless' is the opposite of 'if'
is_raining = false
puts "Go for a walk!" unless is_raining`
    },
    'loops': {
        title: 'Loops',
        explanation: `Ruby provides several ways to loop and iterate. Traditional 'while' loops are available for repeating code as long as a condition is true.

However, the more common and "Ruby-like" way to loop is to use iterators. Methods like '.each', '.times', and '.map' are called on objects (like Arrays or Ranges) and are passed a block of code (using either 'do...end' or '{...}') to execute for each item. This is considered more expressive and less error-prone than manual loops.`,
        example: `# .times iterator
3.times do |i|
  puts "This is loop number #{i + 1}"
end

puts "---"

# .each iterator on an array
fruits = ["apple", "banana", "cherry"]
fruits.each do |fruit|
  puts "I love to eat #{fruit}s."
end`
    },
    'functions': {
        title: 'Functions (Methods)',
        explanation: `In Ruby, functions are more commonly called 'methods'. You define them using the 'def' keyword, followed by the method name and any parameters. The definition is closed with the 'end' keyword.

An interesting feature of Ruby is implicit return. The value of the last evaluated expression in a method is automatically returned, so the 'return' keyword is optional. Parentheses for method calls are also often optional, which can lead to very clean-looking code.`,
        example: `def say_hello(name)
  "Hello, #{name}!" # Implicit return
end

greeting = say_hello("Ruby Developer")
puts greeting

# Method call without parentheses
puts say_hello "World"`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: `Arrays in Ruby are ordered, integer-indexed collections of any object. They are dynamic, meaning they can grow and shrink as you add or remove elements. Arrays are created using square brackets '[]'.

Ruby's 'Array' class is very powerful, with a huge number of built-in methods for adding, removing, sorting, and transforming elements. You can add an element to the end with '<<' (the shovel operator) or '.push()'. You access elements using their index, starting at 0.`,
        example: `my_array = [10, "hello", 3.14, true]

# Access an element
puts "The second element is: #{my_array[1]}"

# Add an element to the end
my_array << "new item"

# Iterate over the array
my_array.each do |item|
  puts "Item: #{item}"
end`
    },
    'strings': {
        title: 'Strings',
        explanation: `Strings in Ruby are objects that hold a sequence of characters. They are mutable, meaning you can change them after they've been created. You can create them with single ('') or double ("") quotes. Double-quoted strings are more powerful as they allow for string interpolation ('#{expression}') and escape sequences like '\\n'.

The 'String' class has a rich API. You can concatenate strings with '+', get the length with '.length', reverse them with '.reverse', and much more.`,
        example: `name = "Ruby"

# String interpolation
greeting = "Hello, #{name}!"
puts greeting

# String methods
puts "Uppercase: #{greeting.upcase}"
puts "Reversed: #{greeting.reverse}"
puts "Includes 'Ruby'? #{greeting.include?("Ruby")}"`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Object References)',
        explanation: `Like Python, Ruby abstracts away direct memory management. There are no pointers in the C sense. All variables in Ruby are references to objects.

When you assign a variable, you are storing a reference to an object in that variable. If you assign 'variable_b = variable_a', both variables now point to the exact same object in memory. If that object is mutable (like an Array or a String), any modification made through one variable will be visible through the other. The '.object_id' method can be used to see the unique identifier for an object, serving a similar purpose to C's '&' operator for seeing if two variables refer to the same object.`,
        example: `# A mutable string object
str_a = "hello"
str_b = str_a # Both variables refer to the SAME object

# Modify the object through one variable
str_b.upcase! # The '!' denotes a method that modifies the object in-place

puts "String A: #{str_a}" # Is now "HELLO"
puts "String B: #{str_b}"
puts "Object ID of A: #{str_a.object_id}"
puts "Object ID of B: #{str_b.object_id}"`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `Ruby is a purely object-oriented language. Everything is an object, and all code is executed in the context of an object. You can create your own custom objects using the 'class' keyword.

A class defines the attributes (instance variables, which start with '@') and behaviors (methods) of its objects. The 'initialize' method is the constructor, called when you create a new object with '.new'. Ruby provides handy shortcuts like 'attr_accessor' to automatically create getter and setter methods for your instance variables.`,
        example: `class Greeter
  # Creates getter and setter methods for @name
  attr_accessor :name

  # Constructor
  def initialize(name = "World")
    @name = name
  end

  # Instance method
  def say_hi
    puts "Hi, #{@name}!"
  end
end

# Create an object
g = Greeter.new("Alice")
g.say_hi

# Use the setter created by attr_accessor
g.name = "Bob"
g.say_hi`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `Ruby provides a simple and elegant way to work with files through its 'File' class. The most common and safest way to handle files is to use the block form of 'File.open'.

When you pass a block to 'File.open', the file is opened, the code in your block is executed, and then Ruby automatically closes the file for you at the end of the block. This prevents you from accidentally leaving files open. You specify a mode like 'r' (read), 'w' (write), or 'a' (append) to determine what you can do with the file.`,
        example: `# Write to a file
File.open("example.txt", "w") do |file|
  file.puts "Hello from Ruby!"
  file.puts "This is a new line."
end
puts "Wrote to file."

# Read from a file
File.open("example.txt", "r") do |file|
  puts "Read from file:"
  file.each_line do |line|
    print line
  end
end`
    },
    'data-structures': {
        title: 'Data Structures (Hashes)',
        explanation: `The primary key-value data structure in Ruby is the 'Hash'. A Hash is a collection of unique keys and their values, similar to a dictionary in Python. Hashes are created with curly braces '{}'.

Keys in a Hash are often Symbols (e.g., ':name'), which are lightweight, immutable strings that are very efficient for use as keys. You access the value by providing its key. Hashes are incredibly versatile and are used extensively in Ruby for everything from passing named arguments to methods to representing JSON objects.`,
        example: `# Creating a hash with symbol keys
person = {
  name: "Alice",
  age: 30,
  city: "New York"
}

# Accessing a value
puts "Name: #{person[:name]}"

# Adding a new key-value pair
person[:job] = "Developer"

# Iterating over a hash
person.each do |key, value|
  puts "#{key.capitalize}: #{value}"
end`
    },
    'algorithms': {
        title: 'Algorithms (Enumerable)',
        explanation: `Ruby's approach to algorithms is often centered around its powerful 'Enumerable' module. This module is mixed into collection classes like Array and Hash, providing them with a vast number of iteration and searching methods.

Instead of writing a manual search loop, you can use methods like '.find' or '.detect' to find the first element that matches a condition. You can use '.select' to find all elements that match, or '.sort' to sort the collection. Leveraging the Enumerable module leads to more concise, readable, and idiomatic Ruby code.`,
        example: `numbers = [4, 8, 15, 16, 23, 42]

# Find the first number greater than 20
found = numbers.find { |n| n > 20 }
puts "First number greater than 20: #{found}" #=> 23

# Select all even numbers
evens = numbers.select { |n| n.even? }
puts "Even numbers: #{evens.inspect}" #=> [4, 8, 16, 42]

# Check if any number is less than 5
any_small = numbers.any? { |n| n < 5 }
puts "Any numbers less than 5? #{any_small}" #=> true`
    },
    'concurrency': {
        title: 'Concurrency (Threads)',
        explanation: `Ruby has built-in support for concurrency using its 'Thread' class. You can create a new thread to run a block of code concurrently with the main program.

Similar to Python, Ruby has a Global VM Lock (GVL), which means that only one thread can execute Ruby code at any given time within a single process. This makes Ruby's threading model best suited for I/O-bound tasks (like web requests or file operations) where threads spend a lot of time waiting. For true parallelism on multi-core CPUs, Ruby's 'Ractor' actor-model feature (in newer versions) or separate processes are used.`,
        example: `puts "Main program started."

# Create and run a new thread
t1 = Thread.new do
  puts "Thread 1: starting."
  sleep(1) # Simulate I/O work
  puts "Thread 1: finishing."
end

# The main thread continues while t1 runs
puts "Main program continues its work."

# Wait for the thread to complete
t1.join

puts "Main program finished."`
    },
    'networking': {
        title: 'Networking (Net::HTTP)',
        explanation: `Ruby's standard library includes powerful modules for networking. For making HTTP requests, the 'Net::HTTP' library is the built-in solution.

'Net::HTTP' provides a complete API for creating HTTP clients that can send GET, POST, and other types of requests. While it is very powerful, its API can be a bit verbose for simple tasks. For this reason, many developers prefer third-party gems like 'HTTParty' or 'Faraday', which provide a simpler, more modern interface on top of the standard library.`,
        example: `require 'net/http'
require 'json'

# Create a URI object from the URL
uri = URI('https://api.publicapis.org/random')

begin
  # Make the GET request
  response = Net::HTTP.get(uri)

  # Parse the JSON response body
  data = JSON.parse(response)

  api_name = data['entries'][0]['API']
  puts "Successfully fetched data. Random API found: #{api_name}"

rescue => e
  puts "An error occurred: #{e.message}"
end`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Blocks, Procs, Lambdas)',
        explanation: `One of Ruby's most defining and powerful features is its flexible use of 'blocks'. A block is a piece of code that you can pass to a method, which can then 'yield' control to it. This is what makes iterators like '.each' and '.times' work.

Blocks are not objects, but they can be converted into objects called 'Procs' or 'lambdas'. These are closures, meaning they remember the context in which they were created. They can be stored in variables, passed around, and executed later. This enables a very powerful style of functional programming in Ruby.`,
        example: `# A method that accepts a block
def my_method
  puts "Entering the method"
  yield # This executes the block that was passed in
  puts "Exiting the method"
end

# Calling the method with a block
my_method do
  puts "This is inside the block!"
end

puts "---"

# Storing a block in a Proc
my_proc = Proc.new { |name| puts "Hello, #{name}!" }

# Calling the Proc
my_proc.call("Proc")`
    },
  },
  rust: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: `Rust's "Hello, World!" program introduces a few core concepts. A program must have a 'main' function ('fn main()'), which is the entry point.

To print to the console, Rust uses a macro called 'println!'. Macros in Rust look like functions but end with an exclamation mark. They are a way of writing code that writes other code (meta-programming), which allows for more powerful features than functions alone. The text string "Hello, world!" is a string literal, which is stored directly in the program's binary.`,
        example: `fn main() {
    println!("Hello, world!");
}`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: `Rust is a statically and strongly typed language. This means the compiler must know the type of every variable at compile time. Variables are declared with the 'let' keyword and are immutable by default. To make a variable mutable (changeable), you must use the 'mut' keyword. This emphasis on immutability helps you write safer, more predictable code.

Rust has a rich set of primitive types, including signed integers ('i32', 'i64'), unsigned integers ('u32', 'u64'), floating-point numbers ('f32', 'f64'), booleans ('bool'), and characters ('char').`,
        example: `fn main() {
    // Immutable variable
    let x = 5;
    println!("The value of x is: {}", x);

    // x = 6; // This would cause a compile error!

    // Mutable variable
    let mut y = 10;
    println!("The initial value of y is: {}", y);
    y = 20;
    println!("The new value of y is: {}", y);
}`
    },
     'operators': {
        title: 'Operators',
        explanation: `Rust supports the standard set of operators you would expect from a systems language. This includes arithmetic (+, -, *, /, %), comparison (==, !=, >, <), and logical (&&, ||, !) operators. Their behavior is straightforward and similar to languages like C++ or Java.

Rust does not support operator overloading in the same flexible way as C++, but it does allow you to implement specific traits (like interfaces) from the standard library (e.g., 'std::ops::Add') on your custom types to enable operators like '+'. This is a more structured and explicit way to define operator behavior.`,
        example: `fn main() {
    let a = 12;
    let b = 5;

    // Arithmetic
    println!("a % b = {}", a % b);

    // Comparison
    println!("Is a > 10? {}", a > 10); // Prints true

    // Logical
    let is_online = true;
    let has_permission = false;
    println!("Can access resource? {}", is_online && has_permission); // Prints false
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Rust's conditional statements are powerful and expressive. The standard 'if-else' construct is available and works as you'd expect. The condition for an 'if' statement must evaluate to a boolean ('bool').

A key feature in Rust is that 'if' is an expression, not just a statement. This means it can evaluate to a value, allowing you to use it on the right side of a 'let' binding. This can lead to very concise code for assigning a value based on a condition.`,
        example: `fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else {
        println!("number is not divisible by 4 or 3");
    }

    // 'if' as an expression
    let condition = true;
    let value = if condition { 5 } else { 0 };
    println!("The value is: {}", value);
}`
    },
    'loops': {
        title: 'Loops',
        explanation: `Rust provides three kinds of loops: 'loop', 'while', and 'for'.

The 'loop' keyword creates an infinite loop, which you can break out of using the 'break' keyword. 'while' loops continue as long as a condition is true. The most common and idiomatic loop in Rust is the 'for' loop, which is used to iterate over any type that implements the 'Iterator' trait, such as a Range ('1..4') or a collection like an array or vector.`,
        example: `fn main() {
    println!("For loop:");
    for number in 1..4 { // The range 1..4 includes 1, 2, and 3
        println!("{}!", number);
    }

    println!("---");

    println!("While loop:");
    let mut count = 3;
    while count != 0 {
        println!("{}!", count);
        count = count - 1;
    }
}`
    },
    'functions': {
        title: 'Functions',
        explanation: `Functions are defined in Rust using the 'fn' keyword. Rust uses 'snake_case' as the conventional style for function and variable names.

You must declare the type of each function parameter. Functions can return a value, and the return type must be declared after an arrow '->'. The return value of the function is the value of the final expression in the function's body. You can return early from a function by using the 'return' keyword and specifying a value, but this is often not needed for the final expression.`,
        example: `fn main() {
    let result = add_five(10);
    println!("The result is {}", result);
}

// This function takes one i32 parameter and returns an i32
fn add_five(x: i32) -> i32 {
    x + 5 // This is an expression, so it's the return value
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: `Rust has two primary collection types for sequences: arrays and vectors.

An array is a collection of objects of the same type stored in contiguous memory. Arrays have a fixed length, which is defined at compile time. A vector ('Vec<T>'), provided by the standard library, is a growable, heap-allocated data structure. Vectors are more flexible than arrays because their size can change at runtime. For this reason, vectors are used more commonly than arrays.`,
        example: `fn main() {
    // An array with a fixed size of 3
    let a: [i32; 3] = [1, 2, 3];
    println!("The second element of the array is: {}", a[1]);

    // A vector, which can grow
    let mut v: Vec<i32> = Vec::new();
    v.push(5);
    v.push(6);
    v.push(7);
    println!("The third element of the vector is: {}", v[2]);
}`
    },
    'strings': {
        title: 'Strings',
        explanation: `Rust has two main types of strings: the string slice 'str' (usually seen as its borrowed form, '&str') and the owned, growable 'String'.

A string literal ("hello") is a string slice ('&str') that is stored in the program's binary and is immutable. The 'String' type is allocated on the heap and can be modified. This distinction is a core part of Rust's ownership system for managing memory safely. You can convert a '&str' to a 'String' using the '.to_string()' method.`,
        example: `fn main() {
    // A string slice (immutable)
    let s1 = "hello";

    // An owned, mutable String
    let mut s2 = String::from("world");

    // We can add to a mutable String
    s2.push_str(", welcome!");
    
    println!("s1: {}", s1);
    println!("s2: {}", s2);
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Ownership and Borrowing)',
        explanation: `Rust's most unique and central feature is its ownership system, which is how it guarantees memory safety without needing a garbage collector. It's a set of rules the compiler checks at compile time.

There are three main rules:
1. Each value in Rust has a variable that’s called its owner.
2. There can only be one owner at a time.
3. When the owner goes out of scope, the value will be dropped.

Instead of "moving" ownership, you can create "references" ('&') to a value, which is known as 'borrowing'. The compiler ensures that references are always valid, preventing dangling pointers and data races.`,
        example: `fn main() {
    let s1 = String::from("hello");

    // s1's ownership is "moved" to the function takes_ownership.
    // s1 cannot be used after this line.
    takes_ownership(s1); 
    // println!("{}", s1); // This would be a compile-time error!

    let x = 5;
    // x is a simple integer, so its value is "copied".
    // x can still be used after this line.
    makes_copy(x);
    println!("x is still valid: {}", x);
}

fn takes_ownership(some_string: String) {
    println!("{}", some_string);
} // Here, some_string goes out of scope and 'drop' is called.

fn makes_copy(some_integer: i32) {
    println!("{}", some_integer);
}`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Structs and Impl)',
        explanation: `Rust is not a traditional object-oriented language like Java or C#, but it has features that allow you to write code in an OOP style. Instead of 'classes', Rust has 'structs' to hold data and 'impl' blocks to define methods on those structs.

A 'struct' is used to define the data attributes. An 'impl' (implementation) block is where you define functions (methods) associated with that struct. The first parameter of a method is always 'self' (or '&self' or '&mut self'), which represents the instance of the struct the method is being called on. This provides encapsulation. Rust uses traits for inheritance and polymorphism.`,
        example: `struct Rectangle {
    width: u32,
    height: u32,
}

// Implementation block for the Rectangle struct
impl Rectangle {
    // A method that "borrows" the instance immutably
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let rect1 = Rectangle { width: 30, height: 50 };

    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area() // Call the method
    );
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `File I/O in Rust is handled by the standard library, primarily through the 'std::fs::File' struct. Rust's approach to I/O, like many other operations that can fail, is built around the 'Result<T, E>' enum.

When you perform an operation like opening a file, it doesn't return the file directly. It returns a 'Result' which will be either 'Ok(file)' if successful, or 'Err(error)' if it failed. You must handle this 'Result', typically with a '.expect()' call (which will panic on error) or a 'match' statement for robust error handling. This forces you to acknowledge and handle potential errors, leading to more robust programs.`,
        example: `use std::fs::File;
use std::io::prelude::*;

fn main() -> std::io::Result<()> {
    // Write to a file
    let mut file_out = File::create("example.txt")?;
    file_out.write_all(b"Hello from Rust!")?;
    println!("Wrote to file.");

    // Read from a file
    let mut file_in = File::open("example.txt")?;
    let mut contents = String::new();
    file_in.read_to_string(&mut contents)?;
    println!("Read from file: {}", contents);

    Ok(())
}`
    },
    'data-structures': {
        title: 'Data Structures (Enums and Structs)',
        explanation: `Rust's data structuring capabilities are very powerful, primarily through 'structs' and 'enums'. A 'struct' is a product type, meaning it contains multiple fields together (field A *and* field B).

An 'enum' is a sum type, meaning it can be one of several possible variants. Rust's enums are particularly powerful because each variant can have its own data associated with it. This allows you to encode rich state in your types. The 'Option<T>' and 'Result<T, E>' types, which are fundamental to Rust, are just enums from the standard library.`,
        example: `// An enum where each variant can hold different data
enum Message {
    Quit, // No data
    Move { x: i32, y: i32 }, // Anonymous struct
    Write(String), // A String
    ChangeColor(u8, u8, u8), // Three u8 values
}

fn process_message(msg: Message) {
    match msg {
        Message::Quit => println!("Quit message received"),
        Message::Move { x, y } => println!("Move to x: {}, y: {}", x, y),
        Message::Write(text) => println!("Text message: {}", text),
        Message::ChangeColor(r, g, b) => println!("Change color to R:{} G:{} B:{}", r, g, b),
    }
}

fn main() {
    process_message(Message::Write(String::from("hello")));
    process_message(Message::Move { x: 10, y: 20 });
}`
    },
     'algorithms': {
        title: 'Algorithms (Iterators)',
        explanation: `Rust's approach to algorithms is heavily influenced by functional programming and is centered around the 'Iterator' trait. An iterator is a structure that produces a sequence of values. Any collection type, like a 'Vec', can be turned into an iterator.

Iterators are lazy, meaning they have no effect until you consume them with methods like '.collect()'. They also have a rich set of "iterator adaptors"—methods like '.map()', '.filter()', and '.fold()'—that let you chain operations together in a highly efficient and expressive way. Writing a 'for' loop is often just syntax sugar for using an iterator.`,
        example: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5];

    // Use iterator adaptors to perform a calculation
    let sum_of_even_squares: i32 = numbers
        .iter() // Create an iterator
        .filter(|&&n| n % 2 == 0) // Keep only the even numbers
        .map(|&n| n * n) // Square each of them
        .sum(); // Sum the results

    println!("The original vector: {:?}", numbers);
    println!("The sum of even squares is: {}", sum_of_even_squares);
}`
    },
    'concurrency': {
        title: 'Concurrency (Threads and Channels)',
        explanation: `Rust's ownership and type system provide powerful compile-time guarantees against common concurrency bugs like data races. This makes writing concurrent code in Rust significantly safer than in many other languages.

You can spawn threads using 'std::thread::spawn'. For communication between threads, Rust encourages a message-passing approach using 'channels'. A channel has a transmitter ('tx') and a receiver ('rx'). One thread sends data through the transmitter, and another receives it on the receiver. The ownership system ensures that data sent across a channel cannot be accidentally used by the sending thread afterward.`,
        example: `use std::sync::mpsc; // multiple producer, single consumer
use std::thread;
use std::time::Duration;

fn main() {
    // Create a channel
    let (tx, rx) = mpsc::channel();

    // Spawn a thread that will send a message
    thread::spawn(move || {
        let val = String::from("hi from the spawned thread");
        println!("Thread: sending message...");
        tx.send(val).unwrap();
        // println!("{}", val); // Compile error! Ownership has moved.
    });

    // Wait for the message in the main thread
    let received = rx.recv().unwrap();
    println!("Main: Got message: '{}'", received);
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: `Like C++, Rust's standard library provides low-level networking primitives like 'TcpStream', but for higher-level protocols like HTTP, the community relies on external libraries called "crates".

The Rust ecosystem has a mature and vibrant set of networking libraries. For asynchronous networking, 'tokio' is the dominant runtime. For HTTP clients and servers, crates like 'hyper' (low-level and fast), 'reqwest' (a convenient client), and 'axum' (a modern web framework) are extremely popular and widely used in production.`,
        example: `// NOTE: This requires adding the 'reqwest' crate to your Cargo.toml
// [dependencies]
// reqwest = { version = "0.11", features = ["blocking", "json"] }

fn main() -> Result<(), reqwest::Error> {
    println!("Fetching a random public API...");

    // Make a blocking GET request using the reqwest crate
    let response: serde_json::Value = reqwest::blocking::get("https://api.publicapis.org/random")?
        .json()?;
    
    let api_name = response["entries"][0]["API"].as_str().unwrap_or("Unknown");

    println!("Found a random API: {}", api_name);

    Ok(())
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Lifetimes)',
        explanation: `Lifetimes are one of Rust's most advanced and unique features, and they are a key part of the ownership system that guarantees memory safety. A lifetime is a construct the compiler uses to ensure that all borrows (references) are valid.

Essentially, a lifetime annotation tells the compiler how long a reference is allowed to live. In many cases, the compiler can infer lifetimes automatically (this is called "lifetime elision"). But in complex scenarios, especially in functions that take and return references, you may need to add explicit lifetime annotations (e.g., <'a>) to help the compiler understand the relationships between the lifetimes of the references.`,
        example: `// A function that takes two string slices and returns the longest one.
// The <'a> is a lifetime annotation.
// It tells Rust that the returned reference will live as long as the
// shortest of the two input references.
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

fn main() {
    let string1 = String::from("long string is long");
    let result;
    {
        let string2 = String::from("xyz");
        result = longest(string1.as_str(), string2.as_str());
        println!("The longest string is '{}'", result);
    }
    // If we tried to print 'result' here, it would be a compile error,
    // because string2 (which result might be pointing to) does not live long enough.
}`
    },
  },
};
