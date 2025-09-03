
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
      explanation: `The "Hello, World!" program is a classic tradition in computer programming. It's often the very first program a developer writes in a new language. Its purpose is simple: to print the phrase "Hello, World!" to the screen. This confirms that your environment is set up correctly and you can run a basic program.

In C, this is done using the Standard Input/Output library, which is included using '#include <stdio.h>'. Think of this line as telling your program, "I need to use some pre-written tools for standard input and output." The 'printf' function is the key tool from this library; it "prints" the text inside the quotation marks to your console. The '\\n' is a special character that means "new line," which moves the cursor down for any subsequent output. Every C program has a 'main' function, which is the starting point where execution begins.`,
      example: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `Imagine you're baking and you have several jars for your ingredients. You label each jar: "Flour," "Sugar," "Salt." In programming, these labeled jars are called **variables**. A variable is a name you give to a storage location in the computer's memory to hold a piece of data.

In C, you must tell the computer what kind of data each "jar" will hold. This is its **data type**. For example, you can't store water in a jar meant only for flour. Common data types include 'int' for integers (whole numbers like 10, -5), 'float' for floating-point numbers (decimals like 3.14), and 'char' for a single character (like 'A').

To create a variable, you first **declare** it by stating its type and name (e.g., 'int my_age;'). Then, you **assign** it a value using the equals sign (e.g., 'my_age = 30;'). You can also do both at once: 'int my_age = 30;'. This process reserves a spot in memory, gives it a name, and puts the data inside.`,
      example: `#include <stdio.h>

int main() {
    int age = 30;          // An integer for a whole number
    float price = 19.99;   // A float for a number with decimals
    char grade = 'A';      // A char for a single character

    printf("Age: %d\\n", age);         // %d is a placeholder for an integer
    printf("Price: %.2f\\n", price);   // %.2f is for a float with 2 decimal places
    printf("Grade: %c\\n", grade);     // %c is for a single character

    return 0;
}`,
    },
    'operators': {
        title: 'Operators',
        explanation: `Operators are special symbols that tell the computer to perform an action, usually on one or more variables. Think of them as the verbs of mathematics and logic in your code. C has several types of operators.

**Arithmetic Operators:** These are for basic math. You have '+' (addition), '-' (subtraction), '*' (multiplication), and '/' (division). There's also '%' (modulus), which gives you the remainder of a division. For example, '10 % 3' would give you '1', because 10 divided by 3 is 3 with a remainder of 1.

**Relational Operators:** These are for comparing two values. They include '==' (is equal to), '!=' (is not equal to), '>' (is greater than), and '<' (is less than). These comparisons always result in a true (represented by the number 1) or false (0).

**Logical Operators:** These are for combining true/false conditions. '&&' means AND (both conditions must be true), while '||' means OR (at least one condition must be true). '!' means NOT, which inverts a condition from true to false, or false to true.`,
        example: `#include <stdio.h>

int main() {
    int a = 10, b = 4;
    
    // Arithmetic
    printf("a + b = %d\\n", a + b);
    printf("a %% b = %d\\n", a % b);

    // Relational
    printf("Is a > b? %d\\n", a > b); // Prints 1, which means true

    // Logical
    int sunny = 1; // true
    int warm = 0; // false
    printf("Is it a good day for the beach? %d\\n", sunny && warm); // Prints 0 (false)

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Imagine giving someone directions. You might say, "**If** the light is green, cross the street. **Otherwise**, wait." This is a conditional statement. It allows your program to make decisions and run different pieces of code based on whether a condition is true or false.

The most common way to do this in C is with an 'if-else' statement. The code inside the 'if' block only runs if its condition is true. If it's false, the program skips it and checks the next condition in an 'else if' block (if you have one). The 'else' block at the end is a catch-all; its code runs only if all the previous 'if' and 'else if' conditions were false. This structure gives your program a way to react differently to different situations.`,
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
        explanation: `Imagine you need to write "I will not be late for class" on a chalkboard 100 times. You wouldn't want to write the instruction 100 times in your code. A **loop** lets you execute a block of code repeatedly until a certain condition is met.

C has a few types of loops. The **'for' loop** is perfect when you know exactly how many times you want to repeat an action. You set up a counter, a condition to check, and a way to increment the counter, all in one line.

The **'while' loop** is used when you don't know how many times you'll need to loop, but you know the condition that needs to be true for it to continue. It checks the condition first, and *then* runs the code block if it's true. The **'do-while' loop** is similar, but it runs the code block *at least once* before checking the condition.`,
        example: `#include <stdio.h>

int main() {
    printf("For loop:\\n");
    // 1. Initialize i=0; 2. Loop as long as i < 3; 3. Increment i after each loop
    for (int i = 0; i < 3; i++) {
        printf("i = %d\\n", i);
    }

    printf("\\nWhile loop:\\n");
    int j = 0;
    while (j < 3) {
        printf("j = %d\\n", j);
        j++; // It's important to change the condition variable inside the loop!
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: `Imagine you have a recipe for baking a cake. Instead of writing out all the steps every time you mention "bake a cake," you just refer to the recipe. A **function** in programming is exactly like that: it's a named, reusable block of code that performs a specific task.

Using functions makes your code more organized, easier to read, and prevents you from repeating yourself. A function can take in data, called **parameters** or **arguments** (the ingredients), do some work with them, and then **return** a result (the finished cake).

In C, you first **declare** a function to let the rest of the program know it exists. Then, you **define** the function, which is where you write the actual code for what it does. Finally, you **call** the function by its name whenever you need to use it.`,
        example: `#include <stdio.h>

// Function declaration (prototype)
int add(int a, int b);

int main() {
    // Function call
    int result = add(5, 3);
    printf("The result is: %d\\n", result);
    return 0;
}

// Function definition (the actual implementation)
int add(int a, int b) {
    return a + b; // It returns the sum of the two parameters
}`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: `Imagine a street with a row of houses, each with a numbered address. An **array** is like that street: it's a collection of items of the same data type, stored one after another in memory. Each item has a numbered position, called an **index**.

This is useful because instead of creating separate variables like 'score1', 'score2', 'score3', you can create a single array called 'scores' to hold all of them.

The most important thing to remember is that indexing starts at **zero**. So, in an array of 5 items, the first item is at index 0, the second at index 1, and the last is at index 4. You declare an array by specifying the type of its elements and the number of elements it will hold in square brackets.`,
        example: `#include <stdio.h>

int main() {
    // Declare an array of 5 integers
    int numbers[5] = {10, 20, 30, 40, 50};

    // Access and print the third element (which is at index 2)
    printf("The third element is: %d\\n", numbers[2]);

    // Change the value of the first element (at index 0)
    numbers[0] = 5;
    printf("The first element is now: %d\\n", numbers[0]);

    return 0;
}`
    },
    'strings': {
      title: 'Strings',
      explanation: `How do we store text like a name or a sentence? In C, a **string** isn't a basic data type like 'int' or 'char'. Instead, it's treated as an **array of characters**.

To tell the computer where the string ends, C adds a special invisible character at the end called the **null character** ('\\0'). So, the string "Hello" is actually stored in memory as the characters 'H', 'e', 'l', 'l', 'o', followed by '\\0'.

Because strings are just arrays, working with them can be manual. C provides a library of tools called '<string.h>' with helpful functions like 'strcpy' to copy a string, 'strcat' to join two strings together, and 'strlen' to get the length of a string (without counting the null character).`,
      example: `#include <stdio.h>
#include <string.h>

int main() {
    char greeting[20] = "Hello, "; // An array of 20 chars, partially filled
    char name[] = "World!";      // An array just big enough for "World!\\0"

    // Join the 'name' string onto the end of the 'greeting' string
    strcat(greeting, name);

    printf("%s\\n", greeting);
    printf("Length of the new string: %zu\\n", strlen(greeting));
    
    return 0;
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: `Every variable you create is stored somewhere in your computer's memory, and each memory location has a unique address, just like a house on a street. A **pointer** is a special kind of variable that doesn't hold a value like a number or character—it holds a **memory address**. It "points" to where another variable lives.

This is a very powerful concept. It allows you to work with memory directly, which is essential for many advanced tasks. You use the ampersand symbol ('&') to get the memory address of a variable. This is called the "address-of" operator.

To declare a pointer, you use an asterisk ('*') between the data type and the variable name. For example, 'int *p_number;' declares a pointer that can hold the address of an integer. To get the value that a pointer is pointing to, you use the '*' again. This is called "dereferencing".`,
        example: `#include <stdio.h>

int main() {
    int age = 30;
    int *p_age = &age; // p_age now stores the memory address of the 'age' variable

    printf("The value of age is: %d\\n", age);
    printf("The memory address of age is: %p\\n", &age);
    printf("The value stored in our pointer is: %p\\n", p_age);
    printf("The value at the address the pointer points to is: %d\\n", *p_age);
    
    return 0;
}`
    },
    'object-oriented-programming': {
      title: 'Object-Oriented Concepts in C',
      explanation: `C is a procedural language, meaning it's organized around functions and procedures. It does not have built-in support for classes and objects like C++ or Python. However, you can simulate some object-oriented ideas using tools that C does provide.

The key tool is the **'struct'** (structure). A struct lets you bundle different variables together into a single, custom data type. For example, you could create a 'Car' struct that contains a 'char' array for its model and an 'int' for its year. This is similar to defining the data attributes of a class.

To simulate methods (the behaviors of an object), you can create functions that take a pointer to your struct as a parameter. These functions can then operate on the data within that specific struct instance. This is a manual way of achieving encapsulation, one of the core principles of Object-Oriented Programming (OOP).`,
      example: `#include <stdio.h>
#include <stdlib.h>

// Define a 'Car' data type using a struct
typedef struct {
    int year;
    int mileage;
} Car;

// A 'method' for our Car type. It takes a pointer to a specific Car.
void drive(Car *c, int miles) {
    c->mileage += miles;
}

int main() {
    // Create an 'object' or 'instance' of our Car type
    Car my_car;
    my_car.year = 2021;
    my_car.mileage = 15000;

    printf("Initial mileage: %d\\n", my_car.mileage);
    drive(&my_car, 250); // Pass the address of my_car to the function
    printf("Mileage after driving: %d\\n", my_car.mileage);
    
    return 0;
}`
    },
    'file-io': {
      title: 'File I/O',
      explanation: `So far, all our data disappears when the program ends. To store information permanently, we need to save it to a **file**. File I/O (Input/Output) in C allows your program to read from and write to files on your computer.

The process starts with a special type of pointer called a 'FILE' pointer. Think of it as a bookmark that keeps track of which file you're working with and where you are in that file.

1.  **Open:** You use the 'fopen()' function to open a file. You tell it the file's name and the "mode" you want to open it in ('r' for read, 'w' for write, 'a' for append).
2.  **Read/Write:** Once the file is open, you can use functions like 'fprintf()' to write text to the file or 'fscanf()' to read text from it.
3.  **Close:** This is very important! When you're done, you must use 'fclose()' to close the file. This saves all your changes and tells the operating system you're finished with it.`,
      example: `#include <stdio.h>

int main() {
    FILE *pFile;

    // 1. Open a file in "write" mode
    pFile = fopen("example.txt", "w");
    if (pFile != NULL) {
        // 2. Write to the file
        fprintf(pFile, "Hello from C!\\nThis is the second line.\\n");
        // 3. Close the file
        fclose(pFile);
        printf("Wrote to file successfully.\\n");
    } else {
        printf("Error opening file!\\n");
        return 1;
    }

    return 0;
}`
    },
    'data-structures': {
      title: 'Data Structures (Structs)',
      explanation: `A data structure is simply a way of organizing data to be used effectively. You've already used one of the simplest data structures: the array. A more versatile tool in C for creating custom data structures is the **'struct'**.

A 'struct' (or structure) lets you group multiple related variables, even of different types, into a single, convenient package. Imagine you want to store information about a student. A student has a name (a character array), an ID (an integer), and a GPA (a float). Instead of tracking three separate variables, you can create a single 'Student' struct that holds all three.

This makes your code much cleaner and more intuitive. You can then create variables of your new struct type and access the individual "member" variables inside it using a dot ('.').`,
      example: `#include <stdio.h>
#include <string.h>

// Define the blueprint for a Student data structure
struct Student {
    char name[50];
    int studentID;
    float gpa;
};

int main() {
    // Create a variable of our new Student type
    struct Student student1;

    // Assign values to the member variables
    strcpy(student1.name, "John Doe");
    student1.studentID = 12345;
    student1.gpa = 3.8;

    // Access the members to print them
    printf("Student Name: %s\\n", student1.name);
    printf("Student ID: %d\\n", student1.studentID);
    printf("Student GPA: %.2f\\n", student1.gpa);

    return 0;
}`
    },
    'algorithms': {
        title: 'Algorithms (Sorting)',
        explanation: `An **algorithm** is a detailed, step-by-step set of instructions for solving a problem or accomplishing a task. You've already been writing simple algorithms! Even a recipe to bake a cake is a type of algorithm. In computer science, we often study algorithms for common tasks like searching for data or sorting it into order.

A classic example is the **Bubble Sort** algorithm. While not the fastest, it's one of the easiest to understand. Imagine you have a list of numbers you want to sort. Bubble Sort works by repeatedly stepping through the list, comparing each pair of adjacent items, and swapping them if they are in the wrong order. Passes through the list are repeated until no swaps are needed, which means the list is sorted. It's called "Bubble Sort" because the smaller or larger elements "bubble" up to their correct position.`,
        example: `#include <stdio.h>

// A function to swap two numbers
void swap(int *xp, int *yp) {
    int temp = *xp;
    *xp = *yp;
    *yp = temp;
}

// The Bubble Sort algorithm
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        // Last i elements are already in place
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(&arr[j], &arr[j + 1]);
            }
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    bubbleSort(arr, n);
    printf("Sorted array: \\n");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency',
        explanation: `Normally, your program runs a single sequence of instructions from top to bottom. But what if you want it to do two things at once? For example, download a file while still allowing the user to click buttons in your application. This is called **concurrency**.

In C, concurrency is usually achieved using **threads**. A thread is like a separate, mini-program running inside your main program. Each thread can execute a different function at the same time. The operating system is responsible for switching between the threads very quickly, giving the illusion that they are running in parallel.

This is an advanced topic because when you have multiple threads accessing the same variables, you have to be very careful to avoid them interfering with each other. This often involves using special tools called mutexes to ensure only one thread can access a piece of data at a time.`,
        example: `#include <stdio.h>
#include <pthread.h> // You may need to link with -lpthread when compiling

// This is the function that our thread will run
void *print_message_function(void *ptr) {
    char *message;
    message = (char *) ptr;
    printf("%s \\n", message);
    return NULL;
}

int main() {
    pthread_t thread1, thread2;
    const char *message1 = "Hello from Thread 1";
    const char *message2 = "Hello from Thread 2";

    // Create two new threads, each running our function
    pthread_create(&thread1, NULL, print_message_function, (void*) message1);
    pthread_create(&thread2, NULL, print_message_function, (void*) message2);

    // Wait for the threads to finish before the main program exits
    pthread_join(thread1, NULL);
    pthread_join(thread2, NULL);

    printf("Main program finished.\\n");
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Sockets)',
        explanation: `Networking allows your program to communicate with other programs over a network, like the internet. This is how web browsers talk to web servers, or how chat applications send messages.

The fundamental building block for network communication in C is the **socket**. A socket is an endpoint for communication that you can create in your program. Think of it like a telephone jack on the wall. Your program can "plug into" this socket to send or receive data.

Socket programming is a very low-level and complex topic. It involves creating a socket, connecting it to a specific IP address and port number of a server, and then sending and receiving raw bytes of data. While powerful, it requires careful management of many details.`,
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
    const char *hello = "Hello from client";
    
    // 1. Create the socket
    if ((sock = socket(AF_INET, SOCK_STREAM, 0)) < 0) {
        printf("\\n Socket creation error \\n");
        return -1;
    }

    serv_addr.sin_family = AF_INET;
    serv_addr.sin_port = htons(PORT);
    
    // 2. Specify the server address to connect to (localhost)
    if(inet_pton(AF_INET, "127.0.0.1", &serv_addr.sin_addr)<=0) {
        printf("\\nInvalid address\\n");
        return -1;
    }

    // 3. Connect to the server
    if (connect(sock, (struct sockaddr *)&serv_addr, sizeof(serv_addr)) < 0) {
        printf("\\nConnection Failed \\n");
        return -1;
    }

    // 4. Send a message
    send(sock , hello , strlen(hello) , 0 );
    printf("Hello message sent\\n");
    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Macros)',
        explanation: `The C preprocessor is a tool that runs before the actual compiler. It scans your code for special directives that start with a '#' symbol. One of its most common features is the **macro**, created with '#define'.

A macro is essentially a find-and-replace rule. You can define a name to represent a constant value. For example, '#define PI 3.14159'. Every time the preprocessor sees 'PI' in your code, it will replace it with '3.14159' before the compiler even sees it.

You can also create function-like macros that take arguments. This can be a way to create very short, fast operations. However, they can be tricky because it's a simple text replacement. If you're not careful with parentheses, you can get unexpected results from the order of operations.`,
        example: `#include <stdio.h>

// A macro to define a constant
#define PI 3.14159

// A function-like macro to calculate the square of a number.
// The extra parentheses are very important for safety!
#define SQUARE(x) ((x) * (x))

int main() {
    int radius = 5;
    double area = PI * SQUARE(radius);
    printf("Area of circle with radius %d is %.2f\\n", radius, area);

    // This is why the extra parentheses matter:
    // SQUARE(2+3) expands to ((2+3) * (2+3)), which correctly calculates 5*5=25.
    // If we had written it as just x*x, it would have expanded to 2+3*2+3 = 11, which is wrong!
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

A **function** is a named block of code that performs a specific task. 'print()' is a function provided by Python whose job is to display things on the console. The text you want to display, called a **string**, is placed inside the parentheses. In Python, you can enclose strings in either single ('') or double ("") quotes. Python is designed to be readable and simple, which is why this common first step is so easy.`,
      example: `# This is a comment in Python. The computer ignores it.
print("Hello, World!")`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `A **variable** is a name you give to a piece of data you want to store and use later. Think of it as a label you stick on a value. To create one in Python, you just pick a name and use the equals sign (=) to assign it a value.

Python is **dynamically typed**, which is a fancy way of saying you don't have to tell Python what kind of data you're storing. It figures it out automatically. For example, if you write 'age = 30', Python knows 'age' holds an integer.

The most common **data types** are:
- **Strings ('str'):** For text, like "Alice".
- **Integers ('int'):** For whole numbers, like 30.
- **Floats ('float'):** For decimal numbers, like 19.99.
- **Booleans ('bool'):** For representing only 'True' or 'False'.`,
      example: `name = "Alice"
age = 30
price = 19.99
is_student = True

print(name)
print(age)
print(f"The price is \${price}") # An f-string lets you embed variables in text
print(f"Is a student? {is_student}")`,
    },
     'operators': {
        title: 'Operators',
        explanation: `Operators are special symbols that perform operations on values and variables.

**Arithmetic Operators:** These perform standard math calculations: '+' (add), '-' (subtract), '*' (multiply), '/' (divide), and '**' (exponent, or "to the power of"). The '%' (modulus) operator gives you the remainder of a division.

**Comparison Operators:** These compare two values and give you a Boolean ('True' or 'False') result. They include '==' (equal to), '!=' (not equal to), '>' (greater than), and '<' (less than).

**Logical Operators:** These combine Boolean values. The main ones are 'and' (returns 'True' only if both sides are true), 'or' (returns 'True' if at least one side is true), and 'not' (flips 'True' to 'False' and 'False' to 'True').`,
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
        explanation: `Conditional statements allow your program to make decisions. They let you run specific blocks of code only if a certain condition is true. In Python, this is done with 'if', 'elif' (short for "else if"), and 'else'.

The program checks the condition next to 'if'. If it's 'True', the indented code block below it is executed, and the rest of the 'elif'/'else' blocks are skipped. If it's 'False', it moves down to the first 'elif' and checks its condition. The 'else' block at the end is a default; its code runs only if all the conditions above it were 'False'.

**Indentation is very important in Python!** The spaces at the beginning of the line tell Python which code belongs to the 'if', 'elif', or 'else' block.`,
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
        explanation: `A **loop** is a way to repeat a block of code multiple times.

The **'for' loop** in Python is the most common. It's used for iterating over a sequence, which can be a list of items, a string of characters, or a range of numbers. For each item in the sequence, it runs the indented code block.

The **'while' loop** is used to repeat a block of code as long as a certain condition is 'True'. The loop will keep running until the condition becomes 'False'. It's important to make sure that something inside the loop eventually changes the condition, otherwise you'll create an infinite loop!`,
        example: `# 'for' loop over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

print("-" * 10)

# 'while' loop
count = 0
while count < 3:
    print(f"Count is {count}")
    count = count + 1 # Increment the count to eventually end the loop`
    },
    'functions': {
        title: 'Functions',
        explanation: `A **function** is a reusable block of code that performs a specific task. You give it a name, and you can "call" it whenever you need it, which saves you from writing the same code over and over again.

You define a function using the 'def' keyword. A function can accept input values, called **parameters** (or arguments), which you list inside the parentheses. It can also produce an output value using the 'return' keyword. When a function returns a value, you can store that result in a variable.`,
        example: `# Define a function named 'greet' that accepts one parameter, 'name'
def greet(name):
    """This is a docstring. It explains what the function does."""
    return f"Hello, {name}!"

# Call the function with the argument "Alice" and store the result
message = greet("Alice")
print(message)

# Call it again with a different argument
message_bob = greet("Bob")
print(message_bob)`
    },
    'arrays-lists': {
        title: 'Lists',
        explanation: `The most common way to store a collection of items in Python is by using a **list**. A list is an ordered, changeable collection of items. This means you can add, remove, and change items after the list has been created. Lists are written with square brackets '[]', with items separated by commas.

The items in a list are **indexed**, meaning they have a position number. The first item is at index 0, the second at index 1, and so on. You can access an item by using its index in square brackets.`,
        example: `# Create a list of strings
my_list = ["apple", "banana", "cherry"]

# Access the first item (at index 0)
print(f"First item: {my_list[0]}")

# Change an item
my_list[1] = "blueberry"
print(f"Modified list: {my_list}")

# Add an item to the end of the list
my_list.append("orange")
print(f"Appended list: {my_list}")`
    },
    'strings': {
        title: 'Strings',
        explanation: `A **string** is a sequence of characters, used to represent text. In Python, strings are **immutable**, which means they cannot be changed after they are created. Any "change," like converting to uppercase, actually creates a brand new string.

Python has many built-in **methods** (functions that belong to an object) that you can use on strings. For example, '.upper()' creates an all-uppercase version, '.replace()' creates a new string with substitutions, and 'len()' (a general function, not a method) can tell you how many characters are in a string.`,
        example: `my_string = "Hello, Python!"

# Get the length of the string
print(f"Length: {len(my_string)}")

# Create a new, uppercase version
print(f"Uppercase: {my_string.upper()}")

# Create a new string with a replacement
new_string = my_string.replace("Python", "World")
print(f"Replaced: {new_string}")

# "Slicing" to get a part of the string (from index 7 up to, but not including, 13)
print(f"Slice: {my_string[7:13]}")`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Variables as References)',
        explanation: `Python manages memory for you automatically, so you don't use pointers like you do in C. Instead, Python variables work as **references**, or labels pointing to objects in memory.

When you write 'a = [1, 2, 3]', you create a list object, and the variable 'a' becomes a reference to it. If you then write 'b = a', you are **not** making a copy of the list. You are creating a second reference, 'b', that points to the *exact same* list object.

This is important for **mutable** objects (like lists), because if you change the list using 'b' (e.g., 'b.append(4)'), you will see that change when you look at 'a'. **Immutable** objects (like numbers and strings) don't have this issue, because any "change" actually creates a new object with a new reference.`,
        example: `# Mutable object (list)
list_a = [1, 2, 3]
list_b = list_a  # Both variables refer to the SAME list object

# Modify the object through the second reference
list_b.append(4)

print(f"List A: {list_a}") # The change is visible here too!
print(f"List B: {list_b}")
print(f"ID of A: {id(list_a)}, ID of B: {id(list_b)}") # They have the same ID

# Immutable object (integer)
num_a = 10
num_b = num_a # Both refer to the object '10'

# This does NOT change the original '10'. It makes 'num_b' refer to a new object '20'.
num_b = 20

print(f"Num A: {num_a}") # Unchanged
print(f"Num B: {num_b}")
print(f"ID of A: {id(num_a)}, ID of B: {id(num_b)}") # They now have different IDs`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `Object-Oriented Programming (OOP) is a way of modeling real-world things in your code. In Python, you can define your own custom object types using a **class**. A class is like a blueprint for creating objects.

For example, you could create a 'Dog' class. The blueprint would define the data that every dog has (its **attributes**, like 'name' and 'age') and the things every dog can do (its **methods**, like 'bark()').

The '__init__()' method is a special method called the **constructor**. It runs automatically when you create a new object from the class. The 'self' parameter refers to the specific object instance being created, allowing you to set its unique attributes.`,
        example: `class Dog:
    # The constructor method
    def __init__(self, name, age):
        # Set the attributes for this specific dog instance
        self.name = name
        self.age = age

    # A method
    def bark(self):
        return "Woof!"

# Create an object (an "instance") from the Dog class blueprint
my_dog = Dog("Buddy", 3)

# Access the object's attributes and call its methods
print(f"My dog's name is {my_dog.name}.")
print(f"He is {my_dog.age} years old.")
print(f"He says: {my_dog.bark()}")`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `To save data permanently, you need to write it to a file. Python makes this easy. The recommended way to work with files is using a 'with' statement. This is great because it automatically closes the file for you when you're done, even if errors happen.

You use the 'open()' function, giving it the filename and a "mode". The most common modes are:
- **'r'** for reading from the file.
- **'w'** for writing to the file (be careful, this will erase any existing content!).
- **'a'** for appending to the file (adds new content to the end).

Inside the 'with' block, you get a file object that has methods like '.read()' to get the content, or '.write()' to put new content into the file.`,
        example: `# Writing to a file using the "write" mode ('w')
with open("example.txt", "w") as f:
    f.write("Hello from Python!\\n")
    f.write("This is a new line.\\n")

print("Finished writing to file.")

# Reading from a file using the "read" mode ('r')
with open("example.txt", "r") as f:
    content = f.read()
    print("Content read from file:")
    print(content)`
    },
    'data-structures': {
        title: 'Data Structures (Dictionaries)',
        explanation: `Besides lists, Python's most important built-in data structure is the **dictionary** ('dict'). A dictionary is an unordered collection of **key-value pairs**. Think of it like a real dictionary: you look up a word (the key) to find its definition (the value).

Dictionaries are created with curly braces {}. Each item consists of a unique key, a colon, and a value. They are incredibly useful for storing related pieces of information, like a user's profile. You can easily access, add, or change a value by using its key in square brackets.`,
        example: `# Creating a dictionary
student = {
    "name": "Alice",
    "student_id": 12345,
    "gpa": 3.9
}

# Accessing a value using its key
print(f"Student's name: {student['name']}")

# Adding a new key-value pair
student["major"] = "Computer Science"

# Printing the whole dictionary
print(student)`
    },
    'algorithms': {
        title: 'Algorithms (Searching)',
        explanation: `An **algorithm** is a set of instructions for solving a problem. Searching for a specific item in a collection is a common problem solved by algorithms.

The simplest search algorithm is the **Linear Search**. It works just like you would expect: it starts at the beginning of a list and checks each item, one by one, until it finds the target value. If it finds the item, it returns its position (index). If it gets to the end of the list without finding the item, it indicates that the item wasn't found. While simple to understand, it can be slow for very large lists.`,
        example: `def linear_search(data_list, target):
    """Searches for a target in a list. Returns the index or None if not found."""
    # Loop through the list with both index and value
    for i, value in enumerate(data_list):
        if value == target:
            return i  # Found it! Return the index.
    return None # Looped through the whole list and didn't find it.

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
        explanation: `**Concurrency** is about making a program do multiple things at the same time. This is especially useful for tasks that involve waiting, like downloading a file from the internet. While your program is waiting for the download to finish, it could be doing other work, like keeping the user interface responsive.

In Python, a common way to achieve this is with **threads**. A thread is like a separate worker that can run a function on its own timeline. You can start multiple threads to handle multiple tasks concurrently.

Due to a feature in standard Python called the Global Interpreter Lock (GIL), threading is best used for I/O-bound tasks (tasks that involve waiting for input/output). For tasks that require heavy calculations on multiple CPU cores at once, Python's 'multiprocessing' module is a better choice.`,
        example: `import threading
import time

def task(name, delay):
    print(f"Thread {name}: starting its task.")
    time.sleep(delay) # Simulate a task that takes time, like a download
    print(f"Thread {name}: finishing.")

# Create two thread objects, telling each which function to run
thread1 = threading.Thread(target=task, args=("A", 2))
thread2 = threading.Thread(target=task, args=("B", 1))

# Start the threads. They will now run concurrently.
thread1.start()
thread2.start()

print("Main: All threads have been started and are running in the background.")

# The 'join' method tells the main program to wait here until a thread is finished.
thread1.join()
thread2.join()

print("Main: All threads have finished.")`
    },
    'networking': {
        title: 'Networking (Requests)',
        explanation: `Networking is how programs communicate over the internet. A very common networking task is making HTTP requests to get information from websites and APIs (Application Programming Interfaces).

While Python has built-in libraries for this, the third-party **'requests'** library is the standard choice because it's so powerful and easy to use. With 'requests', you can fetch the content of a webpage or get data from an API with a single line of code.

Note: 'requests' is not part of the standard Python library, so you need to install it first in your environment, usually with the command: 'pip install requests'.`,
        example: `# Note: This requires the 'requests' library to be installed.
# pip install requests

import requests

try:
    # Make an HTTP GET request to a public API
    response = requests.get("https://api.publicapis.org/random")

    # This will raise an error if the request was not successful (e.g., 404 Not Found)
    response.raise_for_status()

    # Get the response data, which is in JSON format, and convert it to a Python dictionary
    data = response.json()
    
    # Extract a piece of data from the dictionary
    api_name = data['entries'][0]['API']
    print(f"Successfully fetched data. A random API is: {api_name}")

except requests.exceptions.RequestException as e:
    print(f"An error occurred during the network request: {e}")`
    },
    'advanced-language-features': {
        title: 'Advanced Features (List Comprehensions)',
        explanation: `Python has many features that allow you to write powerful code very concisely. One of the most popular is the **list comprehension**. It's a shorter, more readable way to create a new list based on an existing one.

Instead of writing a 'for' loop to create a list, you can do it all in one line inside square brackets. The syntax is: '[expression for item in iterable]'. You can even add an 'if' condition at the end to filter items. This is often more efficient and is considered more "Pythonic" (the idiomatic way of writing Python code) than a standard loop.`,
        example: `# The traditional way to create a list of squares using a for loop
squares_loop = []
for x in range(10): # range(10) gives numbers 0 through 9
    squares_loop.append(x**2)
print(f"Using a loop: {squares_loop}")

# The same task using a list comprehension
squares_comp = [x**2 for x in range(10)]
print(f"Using a comprehension: {squares_comp}")

# You can also add a condition to only include squares of even numbers
even_squares = [x**2 for x in range(10) if x % 2 == 0]
print(f"Even squares only: {even_squares}")`
    },
  },
  cpp: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: `C++ is a powerful language that builds upon C. Its "Hello, World!" program uses the C++ standard library's stream-based input/output, which you access by including '<iostream>'.

Instead of a function like 'printf', C++ uses an object called 'std::cout' (character output stream). You use the '<<' operator, called the stream insertion operator, to send data "into" the stream, which then displays it on the console. 'std::endl' is used to add a newline character and ensure the output is displayed immediately. The 'std::' prefix means that 'cout' and 'endl' are part of the standard ('std') namespace, which helps organize code.`,
      example: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: `Like in C, C++ is **statically-typed**, meaning you must declare the data type of a variable when you create it. A variable is a named location in memory for storing data.

C++ uses the same basic data types as C ('int' for integers, 'float' for decimals, 'char' for single characters), but adds some new ones. A very important addition is the 'bool' type, which can hold only the values 'true' or 'false'.

Furthermore, the C++ standard library provides a powerful 'std::string' class. This is the modern way to work with text, as it's much safer and easier than the character arrays used in C. To use it, you must include the '<string>' header.`,
      example: `#include <iostream>
#include <string>

int main() {
    int age = 25;
    double price = 49.95;    // 'double' is a more precise type for decimals than 'float'
    char grade = 'A';
    bool is_active = true;
    std::string name = "Alice"; // The modern C++ string type

    std::cout << "Name: " << name << std::endl;
    std::cout << "Age: " << age << std::endl;
    std::cout << "Is Active: " << is_active << std::endl; // Prints 1 for true

    return 0;
}`,
    },
     'operators': {
        title: 'Operators',
        explanation: `C++ uses the same familiar operators as C for arithmetic ('+', '-', '*', '/'), comparison ('==', '>', '<'), and logic ('&&', '||', '!').

A powerful feature in C++ is **operator overloading**. This means you can define how standard operators work with your own custom data types (your classes). For example, if you created a 'Vector2D' class to represent a point in space, you could "overload" the '+' operator to correctly add two 'Vector2D' objects together. The '<<' operator used with 'std::cout' is a great example of an overloaded operator that knows how to handle different data types like integers, strings, and booleans.`,
        example: `#include <iostream>

int main() {
    int x = 20, y = 5;

    // Arithmetic
    std::cout << "x / y = " << (x / y) << std::endl;

    // Relational
    std::cout << "Is x == y? " << (x == y) << std::endl; // Prints 0 for false, 1 for true

    // Logical
    bool has_key = true;
    bool door_is_locked = true;
    // We can open the door if we have the key AND the door is NOT locked
    std::cout << "Can open door? " << (has_key && !door_is_locked) << std::endl;

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional statements allow your program to execute different code depending on whether a condition is true or false. C++ uses the same 'if', 'else if', and 'else' structure as C.

The program evaluates the condition inside the 'if' parentheses. If it's true, the code in the following curly braces '{}' is executed. If it's false, the program skips to the 'else if' or 'else' block.

C++ also has the **'switch'** statement. It's useful when you have one variable that you want to compare against a list of specific constant values. It can often be a cleaner alternative to a long chain of 'if-else if' statements.`,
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
        explanation: `A **loop** is used to repeat a block of code. C++ has the same 'for', 'while', and 'do-while' loops that exist in C.

Modern C++ also introduced a significant improvement: the **range-based for loop**. This loop provides a much cleaner and safer way to iterate over every element in a collection (like a vector, an array, or a string). You don't have to manage a counter variable or worry about going past the end of the collection, which helps prevent common bugs. You simply declare a variable that will hold each element in turn.`,
        example: `#include <iostream>
#include <vector>
#include <string>

int main() {
    // A traditional for loop that uses a counter
    for (int i = 0; i < 3; ++i) {
        std::cout << "i = " << i << std::endl;
    }

    std::cout << "---" << std::endl;

    // A modern, range-based for loop
    std::vector<std::string> names = {"Alice", "Bob", "Charlie"};
    // For each 'name' in the 'names' vector...
    for (const std::string &name : names) {
        std::cout << "Hello, " << name << std::endl;
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: `A **function** is a named, reusable block of code. Using functions helps you break down large problems into smaller, manageable pieces.

C++ enhances C's functions with several powerful features. One of the most important is **function overloading**. This allows you to define multiple functions with the same name, as long as they have different parameter lists (either a different number of parameters or different types). The compiler is smart enough to figure out which version to call based on the arguments you provide. This can make your code more intuitive to use.`,
        example: `#include <iostream>

// An overloaded function 'add'. This one works with integers.
int add(int a, int b) {
    std::cout << "Using integer version: ";
    return a + b;
}

// This is also named 'add', but it works with doubles.
double add(double a, double b) {
    std::cout << "Using double version: ";
    return a + b;
}

int main() {
    std::cout << add(3, 4) << std::endl;
    std::cout << add(3.5, 4.2) << std::endl;
    return 0;
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: `While C++ still supports the fixed-size arrays from C, the modern and highly recommended way to handle collections of items is with the **'std::vector'**.

A 'std::vector' is part of the C++ Standard Template Library (STL). It's a **dynamic array**, which means its size can grow and shrink as you add or remove elements. It handles all memory management for you automatically, which is much safer than manual memory management with C-style arrays. Vectors also provide many helpful methods, like '.push_back()' to add an element to the end and '.size()' to check how many elements it contains.`,
        example: `#include <iostream>
#include <vector> // You must include the vector header

int main() {
    // Create a vector of integers. It starts empty.
    std::vector<int> numbers;

    // Add elements to the end of the vector
    numbers.push_back(10);
    numbers.push_back(20);
    numbers.push_back(30);

    // Access an element using its index
    std::cout << "The second element is: " << numbers[1] << std::endl;

    // Iterate over the vector using a range-based for loop
    for (int num : numbers) {
        std::cout << num << " ";
    }
    std::cout << std::endl;

    return 0;
}`
    },
    'strings': {
        title: 'Strings',
        explanation: `The standard and modern way to work with text in C++ is by using the **'std::string'** class, which you get by including the '<string>' header.

This is a huge improvement over C's character arrays. A 'std::string' object automatically manages its own memory, so you don't have to worry about buffer overflows. It also provides many useful features. You can easily join strings together with the '+' operator, find their length with the '.length()' method, and much more, making string manipulation both safer and more convenient.`,
        example: `#include <iostream>
#include <string>

int main() {
    std::string part1 = "Hello, ";
    std::string part2 = "C++ World!";

    // Concatenate strings using the '+' operator
    std::string greeting = part1 + part2;

    std::cout << greeting << std::endl;
    std::cout << "Length: " << greeting.length() << std::endl;
    
    return 0;
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: `C++ gives you the same low-level power as C, including **pointers** (variables that store memory addresses). However, managing memory manually with pointers ('new' and 'delete') is a common source of bugs like memory leaks.

To solve this, modern C++ introduced **smart pointers**. Smart pointers are objects that act like pointers but automatically manage the memory they point to. When a smart pointer is destroyed (for example, when it goes out of scope), it automatically deletes the object it was managing.

The most common type is **'std::unique_ptr'**, which represents exclusive ownership of a piece of memory. Using smart pointers is the recommended way to handle dynamic memory in modern C++. It makes your code vastly safer.`,
        example: `#include <iostream>
#include <memory> // Required for smart pointers

class MyClass {
public:
    MyClass() { std::cout << "MyClass created!\\n"; }
    ~MyClass() { std::cout << "MyClass destroyed!\\n"; } // Destructor
};

int main() {
    // Create a smart pointer.
    // A MyClass object is created on the heap.
    std::unique_ptr<MyClass> smart_ptr = std::make_unique<MyClass>();

    // No need to call 'delete'. When main() ends, smart_ptr goes
    // out of scope and automatically calls the destructor.
    return 0;
}`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `Object-Oriented Programming (OOP) is a core feature of C++. It allows you to model real-world concepts using **objects**. The blueprint for an object is called a **class**.

A class bundles together data (called **attributes** or member variables) and functions that operate on that data (called **methods** or member functions).

A key principle of OOP is **encapsulation**. In C++, you can use the 'public' and 'private' keywords to control access. 'public' members can be accessed from anywhere, while 'private' members can only be accessed by the class's own methods. This helps protect your data from being changed in unexpected ways. The **constructor** is a special method that is called automatically when you create a new object of the class.`,
        example: `#include <iostream>
#include <string>

class Car {
private: // Data is typically private
    std::string brand;
    int year;

public: // Methods are typically public
    // Constructor
    Car(std::string b, int y) {
        brand = b;
        year = y;
    }

    // Method
    void display_info() {
        std::cout << "This is a " << year << " " << brand << "." << std::endl;
    }
};

int main() {
    // Create an object (instance) of the Car class
    Car myCar("Toyota", 2022);
    myCar.display_info();

    return 0;
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `C++ uses a stream-based approach for File I/O (Input/Output), which is found in the '<fstream>' header. This is a more modern, object-oriented way to handle files compared to C.

You use specific stream objects for reading and writing:
- **'std::ofstream'** (output file stream) to write data *to* a file.
- **'std::ifstream'** (input file stream) to read data *from* a file.

These objects work just like 'std::cout' and 'std::cin'. You use the same stream insertion '<<' and extraction '>>' operators. This makes the code for writing to the console and writing to a file look very similar and intuitive. It's important to 'close()' the file stream when you're done.`,
        example: `#include <iostream>
#include <fstream> // File Stream header
#include <string>

int main() {
    // Create an output file stream and open a file
    std::ofstream outFile("example.txt");
    if (outFile.is_open()) {
        outFile << "Hello from C++!" << std::endl;
        outFile << "This is a new line." << std::endl;
        outFile.close(); // Close the file
        std::cout << "Successfully wrote to file." << std::endl;
    }

    // Create an input file stream and open the same file
    std::string line;
    std::ifstream inFile("example.txt");
    if (inFile.is_open()) {
        std::cout << "Reading from file:" << std::endl;
        while (getline(inFile, line)) { // Read the file line by line
            std::cout << line << std::endl;
        }
        inFile.close(); // Close the file
    }

    return 0;
}`
    },
    'data-structures': {
        title: 'Data Structures (STL)',
        explanation: `One of the biggest advantages of C++ is its **Standard Template Library (STL)**, which provides a rich set of pre-built, highly efficient data structures and algorithms.

Besides 'std::vector' (a dynamic array), some of the most useful data structures in the STL are:
- **'std::map':** A collection of key-value pairs, sorted by key. Excellent for lookups, like a dictionary.
- **'std::set':** A collection of unique items, kept in sorted order.
- **'std::list':** A doubly-linked list, efficient at inserting or removing elements in the middle of the list.
- **'std::stack' and 'std::queue':** Adaptors that provide Last-In, First-Out and First-In, First-Out data structures.

Using these standard containers is almost always better than building your own from scratch.`,
        example: `#include <iostream>
#include <map>
#include <string>

int main() {
    // Create a map that links string keys to integer values
    std::map<std::string, int> student_ages;

    // Add elements to the map
    student_ages["Alice"] = 20;
    student_ages["Bob"] = 22;
    student_ages.insert({"Charlie", 21});

    // Access a value using its key
    std::cout << "Bob's age is: " << student_ages["Bob"] << std::endl;

    // Iterate over the map. The 'auto' keyword lets the compiler figure out the type.
    for (const auto& pair : student_ages) {
        std::cout << pair.first << " is " << pair.second << " years old." << std::endl;
    }

    return 0;
}`
    },
     'algorithms': {
        title: 'Algorithms (STL)',
        explanation: `The C++ Standard Template Library (STL) doesn't just provide data structures; it also gives you a powerful library of **algorithms** to work with them. These are found in the '<algorithm>' header.

These algorithms are generic, meaning they can work on different types of data structures (like 'std::vector' or 'std::list') through a concept called **iterators**. An iterator is an object that acts like a pointer to an element in a container.

Functions like 'std::sort', 'std::find', 'std::count', and 'std::for_each' provide efficient, battle-tested implementations of common tasks. Using the STL algorithms is faster, safer, and leads to more readable code than writing these loops by hand.`,
        example: `#include <iostream>
#include <vector>
#include <algorithm> // Required for STL algorithms

void printVector(const std::vector<int>& vec) {
    for (int num : vec) {
        std::cout << num << " ";
    }
    std::cout << std::endl;
}

int main() {
    std::vector<int> nums = {64, 34, 25, 12, 22, 11, 90};
    
    std::cout << "Unsorted vector: ";
    printVector(nums);

    // Use the STL sort algorithm.
    // .begin() and .end() return iterators to the start and end of the vector.
    std::sort(nums.begin(), nums.end());

    std::cout << "Sorted vector:   ";
    printVector(nums);

    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency (std::thread)',
        explanation: `Modern C++ (since the C++11 standard) includes built-in support for **concurrency** in its standard library, which you access via the '<thread>' header. This provides a standard, cross-platform way to work with threads, which is a major advantage.

A **thread** is a separate flow of execution that can run concurrently with your main program. You can create a new thread by creating a 'std::thread' object and giving it a function to run. The main program can continue to do its own work while the new thread runs in the background.

To wait for a thread to finish its work before continuing, you call its '.join()' method. This is important to ensure your main program doesn't exit before your threads have completed their tasks.`,
        example: `#include <iostream>
#include <thread>
#include <chrono> // For time durations

void task(std::string name) {
    std::cout << "Task " << name << " started." << std::endl;
    // Make the thread sleep to simulate doing work
    std::this_thread::sleep_for(std::chrono::seconds(1));
    std::cout << "Task " << name << " finished." << std::endl;
}

int main() {
    std::cout << "Main program started." << std::endl;

    // Create and launch two new threads
    std::thread t1(task, "A");
    std::thread t2(task, "B");

    // Wait for the threads to complete their execution
    t1.join();
    t2.join();

    std::cout << "Main program finished." << std::endl;
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: `The C++ standard library does not include high-level networking features like HTTP clients. To perform network programming, developers rely on powerful third-party libraries that are built on top of the low-level socket APIs provided by the operating system.

A very popular and powerful library for this is **Boost.Asio**. It provides a comprehensive framework for both synchronous and asynchronous network programming and has heavily influenced the official C++ networking proposal.

For simpler tasks, especially just making HTTP requests, libraries like **'cpp-httplib'** are very popular. They are often header-only, meaning you can just drop a single file into your project to get started, which makes them very easy to use.`,
        example: `// NOTE: This is a conceptual example using the popular 'cpp-httplib' library.
// It requires downloading the 'httplib.h' header file to compile and run.

#include <iostream>
#include "httplib.h" // A third-party library header

int main() {
    // Create an HTTP client object for a specific server
    httplib::Client cli("http://www.example.com");

    // Send a GET request to the root path ("/")
    if (auto res = cli.Get("/")) {
        // Check the status code of the response
        if (res->status == 200) {
            std::cout << "Successfully fetched page content from example.com." << std::endl;
        } else {
            std::cout << "Server responded with status code: " << res->status << std::endl;
        }
    } else {
        // If the request failed entirely (e.g., no internet connection)
        auto err = res.error();
        std::cout << "HTTP request failed: " << httplib::to_string(err) << std::endl;
    }

    return 0;
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Templates)',
        explanation: `**Templates** are one of the most powerful features of C++. They are the foundation of generic programming in the language. Templates allow you to write functions and classes that can work with any data type, without having to rewrite the code for each type.

You define a template using the 'template <typename T>' syntax, where 'T' is a placeholder for any type. When you call a template function with an 'int', the compiler generates a version of that function specifically for 'int'. If you call it with a 'std::string', it generates another version for strings. This gives you the best of both worlds: the flexibility of generic code and the type safety and performance of specific code. The entire Standard Template Library (STL) is built on this concept.`,
        example: `#include <iostream>
#include <string>

// A function template. 'T' can be any type that supports the '>' operator.
template <typename T>
T get_max(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    // The compiler will generate three different versions of get_max for us:
    // one for int, one for double, and one for std::string.
    
    std::cout << "Max of 5 and 10 is: " << get_max(5, 10) << std::endl;
    std::cout << "Max of 12.5 and 9.8 is: " << get_max(12.5, 9.8) << std::endl;
    std::cout << "Max of 'hello' and 'world' is: '" << get_max(std::string("hello"), std::string("world")) << "'" << std::endl;

    return 0;
}`
    },
  },
  ruby: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: `Ruby is famous for its clean and readable syntax, and its "Hello, World!" is a perfect example. You simply use the 'puts' method.

'puts' is short for "put string". It's a built-in method in Ruby that prints whatever you give it to the console. A nice feature is that 'puts' automatically adds a new line at the end, so your next piece of output will start on a fresh line. This makes it very convenient for displaying information.`,
        example: `# In Ruby, comments start with a '#'
puts "Hello, World!"`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: `In Ruby, **everything is an object**, even numbers and text. A **variable** is simply a name that refers to one of these objects. You create a variable by choosing a name and using the equals sign (=) to assign it to an object. By convention, variable names in Ruby use 'snake_case' (all lowercase, with words separated by underscores).

Like Python, Ruby is **dynamically typed**, so you don't have to declare a variable's type. Ruby understands the type of the object automatically.

Common types (which are actually classes in Ruby) are:
- **String:** For text, like "Jane".
- **Integer:** For whole numbers.
- **Float:** For decimal numbers.
- **true** and **false:** Special objects representing boolean values.`,
        example: `first_name = "Jane"
user_age = 28
account_balance = 150.75
is_active = true

puts first_name
puts user_age
# String interpolation is a clean way to embed variables inside a string
puts "Balance: #{account_balance}"
puts "Active? #{is_active}"`
    },
    'operators': {
        title: 'Operators',
        explanation: `A unique aspect of Ruby is that most **operators are actually methods in disguise**. When you write '5 + 3', you are really calling the '+' method on the Integer object '5' and passing '3' as the argument. This means classes can define their own behavior for these operators.

Ruby supports the standard operators you'd expect:
- **Arithmetic:** '+', '-', '*', '/', '**' (exponent), and '%' (modulus).
- **Comparison:** '==', '!=', '>', '<', returning 'true' or 'false'.
- **Logical:** '&&' (and), '||' (or), and '!' (not) for combining boolean expressions.`,
        example: `num1 = 15
num2 = 4

# Arithmetic
# In Ruby, dividing two integers results in an integer
puts "num1 / num2 = #{num1 / num2}" # Result is 3
puts "num1 % num2 = #{num1 % num2}" # Remainder is 3

# Comparison
puts "Is num1 < num2? #{num1 < num2}"

# Logical
has_permission = true
is_logged_in = true
puts "Can access content? #{has_permission && is_logged_in}"`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: `Conditional statements let your program make decisions. In Ruby, the main structure is 'if', 'elsif', and 'else', which must be closed with an 'end' keyword.

Ruby also provides some elegant shortcuts for simple conditions. You can write a statement on a single line using a **modifier 'if'**. For example: 'puts "Welcome!" if user.is_admin?'.

Another useful and readable conditional is **'unless'**, which is the opposite of 'if'. The code block for 'unless' runs only if the condition is 'false'. This can make your code read more like natural English.`,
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
        explanation: `While Ruby has traditional loops like 'while', the more common and idiomatic way to repeat code is by using **iterators**. Iterators are methods that you call on objects (like an Array or a Range of numbers) to perform an action for each item.

You pass a **block** of code to these iterator methods. A block is a chunk of code enclosed in either 'do...end' or curly braces '{}' that you can pass to a method.

Common iterators include:
- **.times:** Runs a block a specific number of times.
- **.each:** Runs a block for every element in a collection, like an array.
This approach is often preferred because it's more expressive and less prone to errors than managing a loop counter manually.`,
        example: `# The .times iterator
3.times do |i|
  # The |i| is the block variable, which holds the current loop number (0, 1, 2)
  puts "This is loop number #{i + 1}"
end

puts "---"

# The .each iterator on an array
fruits = ["apple", "banana", "cherry"]
fruits.each do |fruit|
  # The 'fruit' variable holds the current element from the array
  puts "I love to eat #{fruit}s."
end`
    },
    'functions': {
        title: 'Functions (Methods)',
        explanation: `In Ruby, functions are usually called **methods**. You define a method with the 'def' keyword, followed by the method name and its parameters. The method definition is closed with the 'end' keyword.

A key feature of Ruby is **implicit return**. This means the result of the very last line of code evaluated in a method is automatically returned. You can use the 'return' keyword to return early, but it's often not necessary for the final value.

Another common convention is that parentheses are often optional when calling a method, which can lead to very clean, readable code.`,
        example: `def say_hello(name)
  # This is the last expression, so its value will be returned automatically
  "Hello, #{name}!"
end

# Call the method and store its return value
greeting = say_hello("Ruby Developer")
puts greeting

# You can also call it without parentheses
puts say_hello "World"`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: `An **Array** in Ruby is an ordered collection of objects. They are very flexible: they can hold objects of different types (numbers, strings, etc.) and they are **dynamic**, meaning you can add and remove items, and the array will grow or shrink automatically. Arrays are created using square brackets '[]'.

Items in an array are accessed by their **index**, which starts at 0. Ruby's Array class is incredibly rich with helpful methods. You can add an item to the end with '<<' (the shovel operator) or '.push()', remove the last item with '.pop()', sort the array with '.sort()', and much more.`,
        example: `my_array = [10, "hello", 3.14, true]

# Access an element by its index
puts "The second element is: #{my_array[1]}"

# Add an element to the end of the array
my_array << "new item"

# Iterate over the array and print each item
my_array.each do |item|
  puts "Item: #{item}"
end`
    },
    'strings': {
        title: 'Strings',
        explanation: `**Strings** are objects that represent a sequence of characters. A key feature in Ruby is that strings are **mutable**, meaning you can modify them after they've been created.

You can create strings with single quotes ('') or double quotes (""). Double quotes are more powerful because they allow for **string interpolation** (embedding expressions with '#{}') and they interpret escape sequences like '\\n' for a new line.

Ruby's 'String' class provides a vast number of useful methods for manipulation, such as '.upcase', '.reverse', and '.include?'.`,
        example: `name = "Ruby"

# String interpolation only works in double-quoted strings
greeting = "Hello, #{name}!"
puts greeting

# Some useful string methods
puts "Uppercase: #{greeting.upcase}"
puts "Reversed: #{greeting.reverse}"
puts "Does it include 'Ruby'? #{greeting.include?("Ruby")}"`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Object References)',
        explanation: `Ruby handles memory management for you, so it does not have pointers in the way C does. Instead, every variable is a **reference** to an object.

This means when you write 'a = "hello"', the variable 'a' doesn't contain the string itself, but rather a reference (or pointer) to a String object in memory. If you then assign 'b = a', both 'a' and 'b' now refer to the *exact same* String object.

Since many objects in Ruby (like Strings and Arrays) are **mutable**, modifying the object through one variable will be reflected in the other. You can see the unique ID of an object with the '.object_id' method to confirm if two variables are pointing to the same object.`,
        example: `# A mutable String object
str_a = "hello"
# str_b now points to the same object as str_a
str_b = str_a

# The '!' at the end of a method name is a convention indicating
# that it modifies the object itself (a "destructive" method).
str_b.upcase!

puts "String A: #{str_a}" # The change is visible here too!
puts "String B: #{str_b}"
puts "Object ID of A: #{str_a.object_id}"
puts "Object ID of B: #{str_b.object_id}" # The IDs are identical`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Classes)',
        explanation: `Ruby is a purely **object-oriented** language. Every value is an object, and objects are created from a blueprint called a **class**. A class defines the data and behaviors of its objects.

- **Attributes:** The data of an object is stored in **instance variables**, which always start with an '@' sign (e.g., '@name').
- **Behaviors:** The behaviors are defined as **methods** inside the class.
- **Constructor:** The 'initialize' method is a special method that acts as the constructor. It's called automatically when you create a new object with the '.new' method.

Ruby provides helpful shortcuts like 'attr_accessor' to automatically create methods for reading and writing instance variables, which keeps your class definitions clean.`,
        example: `class Greeter
  # This is a shortcut that automatically creates a 'name' getter
  # and a 'name=' setter method for the @name instance variable.
  attr_accessor :name

  # The constructor
  def initialize(name = "World")
    @name = name
  end

  # An instance method
  def say_hi
    puts "Hi, #{@name}!"
  end
end

# Create a new Greeter object
g = Greeter.new("Alice")
g.say_hi

# Use the 'name=' setter method created by attr_accessor
g.name = "Bob"
g.say_hi`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `Ruby provides a simple and safe way to work with files using the 'File' class. The best practice is to use the **block form** of 'File.open'.

When you pass a block of code (using 'do...end' or '{}') to 'File.open', Ruby guarantees that the file will be **automatically closed** for you when the block is finished. This is very safe and prevents common errors.

You provide 'File.open' with a filename and a mode:
- **'r'** to read from the file.
- **'w'** to write to the file (this will overwrite the existing file).
- **'a'** to append to the end of the file.`,
        example: `# Write to a file using a block
File.open("example.txt", "w") do |file|
  file.puts "Hello from Ruby!"
  file.puts "This is a new line."
end
puts "Wrote to file."

# Read from the file, also using a block
File.open("example.txt", "r") do |file|
  puts "Read from file:"
  # .each_line is a convenient way to read a file line by line
  file.each_line do |line|
    print line
  end
end`
    },
    'data-structures': {
        title: 'Data Structures (Hashes)',
        explanation: `Besides Arrays, the most important data structure in Ruby is the **Hash**. A Hash is a collection of **key-value pairs**, much like a dictionary in the real world. You use a unique key to look up its associated value.

Hashes are created with curly braces '{}'. In modern Ruby, it's common to use **Symbols** as keys (e.g., ':name'). A Symbol is a lightweight, immutable identifier that is very efficient for use as a hash key. You access a value by providing its key in square brackets. Hashes are extremely versatile and are used everywhere in Ruby.`,
        example: `# Creating a hash with symbol keys (the modern syntax)
person = {
  name: "Alice",
  age: 30,
  city: "New York"
}

# Accessing a value using its symbol key
puts "Name: #{person[:name]}"

# Adding a new key-value pair
person[:job] = "Developer"

# Iterating over a hash
person.each do |key, value|
  puts "#{key.to_s.capitalize}: #{value}"
end`
    },
    'algorithms': {
        title: 'Algorithms (Enumerable)',
        explanation: `Ruby has a powerful module called **Enumerable** that is included in collection classes like Array and Hash. This module provides dozens of built-in methods for iteration, searching, sorting, and transforming data.

The "Ruby way" to solve many algorithmic problems is to leverage these Enumerable methods rather than writing manual loops. For example, instead of writing a 'for' loop to find an item, you can just use the '.find' method and give it a block of code that defines what you're looking for. This leads to code that is more declarative (you say *what* you want, not *how* to get it), more concise, and easier to read.`,
        example: `numbers = [4, 8, 15, 16, 23, 42]

# Find the first number that is greater than 20
found = numbers.find { |n| n > 20 }
puts "First number > 20: #{found}" #=> 23

# Select all numbers that are even
evens = numbers.select { |n| n.even? }
puts "Even numbers: #{evens.inspect}" #=> [4, 8, 16, 42]

# Check if *any* number is less than 5
any_small = numbers.any? { |n| n < 5 }
puts "Any numbers < 5? #{any_small}" #=> true`
    },
    'concurrency': {
        title: 'Concurrency (Threads)',
        explanation: `**Concurrency** is about having different parts of your program make progress at the same time. Ruby provides a 'Thread' class for this purpose. A **thread** is a separate path of execution that can run a block of code concurrently with the rest of your program.

This is very useful for tasks that involve waiting, like making a request over the internet. While one thread is waiting for the network response, another thread can continue doing other work.

Like Python, standard Ruby has a Global VM Lock (GVL), which means only one thread can be executing Ruby code at any single moment. This makes threading ideal for I/O-bound tasks (where the program spends time waiting), but not for CPU-bound tasks (heavy calculations) that you want to run in parallel on a multi-core processor.`,
        example: `puts "Main program started."

# Create and run a new thread. The code inside the block will run concurrently.
t1 = Thread.new do
  puts "Thread 1: Starting task..."
  sleep(1) # Simulate a task that involves waiting (like a network request)
  puts "Thread 1: Finished."
end

puts "Main program continues while the thread is running."

# The .join method makes the main program wait here until the thread is complete.
t1.join

puts "Main program finished."`
    },
    'networking': {
        title: 'Networking (Net::HTTP)',
        explanation: `Ruby's standard library comes with built-in tools for networking. The primary library for making HTTP requests (the language of the web) is **'Net::HTTP'**.

'Net::HTTP' allows you to create client requests to communicate with web servers. You can use it to fetch web pages, interact with APIs, and more. While it's very powerful and always available, its API can be a bit detailed for simple requests. Because of this, many Ruby developers use third-party libraries (gems) like 'HTTParty' or 'Faraday' that provide a simpler interface for common networking tasks.`,
        example: `require 'net/http'
require 'json'
require 'uri'

# Create a URI object from the URL string
uri = URI.parse('https://api.publicapis.org/random')

begin
  # Make the HTTP GET request and get the response
  response = Net::HTTP.get_response(uri)

  # Check if the request was successful
  if response.is_a?(Net::HTTPSuccess)
    # Parse the JSON response body into a Ruby Hash
    data = JSON.parse(response.body)
    api_name = data['entries'][0]['API']
    puts "Successfully fetched data. Random API found: #{api_name}"
  else
    puts "Request failed with status: #{response.code}"
  end
rescue => e
  puts "An error occurred: #{e.message}"
end`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Blocks, Procs, Lambdas)',
        explanation: `One of Ruby's most powerful and distinctive features is its use of **blocks**. A block is a piece of code that can be passed to a method. The method can then "yield" control to the block, executing it at a specific point. This is the mechanism that powers all of Ruby's iterators like '.each' and '.times'.

Blocks are not objects themselves, but they can be converted into objects called **Procs** or **lambdas**. These are a type of **closure**, which means they are functions that can be stored in variables and passed around, all while remembering the environment in which they were created. This enables a powerful functional programming style and is a key part of what makes Ruby so flexible.`,
        example: `# A method that accepts a block
def my_method
  puts "Entering the method"
  yield # This keyword executes the block that was passed in
  puts "Exiting the method"
end

# Calling the method and passing it a block using 'do...end'
my_method do
  puts "This is the code inside the block!"
end

puts "---"

# Storing a block in a variable as a Proc object
my_proc = Proc.new { |name| puts "Hello, #{name}!" }

# Calling the Proc object later
my_proc.call("Proc")`
    },
  },
  rust: {
    'hello-world': {
        title: 'Hello, World!',
        explanation: `Rust is a systems programming language focused on safety and performance. Its "Hello, World!" program introduces a few core ideas. Every executable Rust program must have a 'main' function ('fn main()'), which is the first code that runs.

To print text, Rust uses a **macro** called 'println!'. Macros in Rust are different from functions and are identified by the exclamation mark '!'. They are a way for code to write other code, which allows them to do more than regular functions. Here, 'println!' takes a string literal ("Hello, world!") and prints it to the console, followed by a new line.`,
        example: `fn main() {
    println!("Hello, world!");
}`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: `Rust is a **statically-typed** language, which means it must know the type of every variable when the code is compiled. This helps catch errors early.

You declare variables with the 'let' keyword. A key feature of Rust is that variables are **immutable by default**. This means once you assign a value to a variable, you cannot change it. This is a safety feature that helps prevent bugs. If you need a variable that you can change, you must explicitly declare it as mutable using 'let mut'.

Rust has standard data types like 'i32' (a 32-bit signed integer), 'f64' (a 64-bit float), 'bool' (for 'true' or 'false'), and 'char' for single characters.`,
        example: `fn main() {
    // An immutable variable. Its value can never be changed.
    let x = 5;
    println!("The value of x is: {}", x);

    // This would cause a compile-time error:
    // x = 6;

    // A mutable variable. We can change its value.
    let mut y = 10;
    println!("The initial value of y is: {}", y);
    y = 20;
    println!("The new value of y is: {}", y);
}`
    },
     'operators': {
        title: 'Operators',
        explanation: `Rust includes the standard set of operators you'd find in most programming languages.

- **Arithmetic:** '+', '-', '*', '/', and '%' (modulus for remainder).
- **Comparison:** '==', '!=', '>', '<', '>=', '<='. These evaluate to a boolean ('true' or 'false').
- **Logical:** '&&' (and), '||' (or), and '!' (not). These work with boolean values to create more complex conditions.

Unlike some languages, Rust is more restrictive about operator overloading. You can't freely define any operator for your types. Instead, you can implement specific **traits** (like interfaces) from the standard library, such as 'std::ops::Add', to enable operators like '+' for your custom structs. This makes the process more explicit and safe.`,
        example: `fn main() {
    let a = 12;
    let b = 5;

    // Arithmetic
    println!("a % b = {}", a % b); // Remainder is 2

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
        explanation: `Rust uses 'if', 'else if', and 'else' for conditional logic. The condition you check **must** be a 'bool' (true or false). Rust will not automatically convert other types (like the number 0) to false.

A powerful feature in Rust is that 'if' is an **expression**, not just a statement. This means it can produce a value. You can use an 'if-else' block on the right side of a 'let' statement to assign a value to a variable. This allows for very concise and readable code. Both blocks of the 'if-else' expression must return a value of the same type.`,
        example: `fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number is divisible by 4");
    } else if number % 3 == 0 {
        println!("number is divisible by 3");
    } else {
        println!("number is not divisible by 4 or 3");
    }

    // Using 'if' as an expression to assign a value
    let condition = true;
    let value = if condition { 5 } else { 0 }; // The value of the expression is 5
    println!("The value is: {}", value);
}`
    },
    'loops': {
        title: 'Loops',
        explanation: `Rust provides three ways to repeat code: 'loop', 'while', and 'for'.

- **'loop':** This creates an infinite loop that will run forever until you explicitly tell it to stop, usually with the 'break' keyword.
- **'while':** This loop will continue as long as its condition remains 'true'.
- **'for':** This is the most common and powerful loop in Rust. It is used to iterate over a collection of items, like an array, a vector, or a range of numbers ('1..4'). It's safer than traditional C-style 'for' loops because it's impossible to accidentally go past the end of the collection.`,
        example: `fn main() {
    println!("For loop:");
    // A 'for' loop over a range. The range '1..4' includes numbers 1, 2, and 3.
    for number in 1..4 {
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
        explanation: `You define functions in Rust with the 'fn' keyword. By convention, function and variable names use 'snake_case'.

Rust is strongly typed, so you **must** declare the data type of every function parameter.

If your function returns a value, you must declare its type after an arrow '->'. In Rust, the last line of a function is an **expression**, and its value will be automatically returned without needing the 'return' keyword or a semicolon. You can use 'return' to return a value early, but for the final expression, it's idiomatic to omit it.`,
        example: `fn main() {
    let result = add_five(10);
    println!("The result is {}", result);
}

// This function takes one parameter 'x' of type 'i32' (32-bit integer)
// and returns a value of type 'i32'.
fn add_five(x: i32) -> i32 {
    x + 5 // No semicolon means this is an expression, and its value is returned.
}`
    },
    'arrays-lists': {
        title: 'Arrays and Vectors',
        explanation: `Rust has two main types for storing a sequence of items: arrays and vectors.

An **array** is a simple, fixed-size collection where all elements must have the same type. The length of an array is part of its type and cannot be changed. Arrays are useful when you know exactly how many elements you will have.

A **vector** ('Vec<T>') is a more flexible, growable collection provided by the standard library. It stores its data on the heap, which allows it to change size at runtime. You can add elements with '.push()' and remove them with '.pop()'. Because of their flexibility, vectors are used more often than arrays.`,
        example: `fn main() {
    // An array of type [i32; 3] (3 integers)
    let a: [i32; 3] = [1, 2, 3];
    println!("The second element of the array is: {}", a[1]);

    // A vector of integers. It starts empty.
    let mut v: Vec<i32> = Vec::new();
    // Use .push() to add elements. The vector will grow automatically.
    v.push(5);
    v.push(6);
    v.push(7);
    println!("The third element of the vector is: {}", v[2]);
}`
    },
    'strings': {
        title: 'Strings',
        explanation: `Rust's handling of strings is a key part of its focus on safety and memory management. There are two main string types:

1.  **'&str' (string slice):** This is a "view" into some string data. It's a reference to a sequence of characters stored somewhere else, often in your program's binary code. String literals (like '"hello"') are of this type. They are lightweight but immutable (you can't change them).

2.  **'String':** This is an owned, growable string type provided by the standard library. It manages its own memory on the heap, so you can modify it, add to it, and grow it as needed.

This distinction is crucial for Rust's ownership system. You'll often see functions that take '&str' because it's more flexible, as you can easily create a slice from a 'String'.`,
        example: `fn main() {
    // s1 is a string slice (&str). It's a reference to text hardcoded into the program.
    let s1 = "hello";

    // s2 is an owned String. We can modify it.
    let mut s2 = String::from("world");

    // Add more text to our owned String
    s2.push_str(", welcome!");
    
    println!("s1: {}", s1);
    println!("s2: {}", s2);
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory (Ownership and Borrowing)',
        explanation: `Rust's most revolutionary feature is its **ownership system**, which guarantees memory safety without a garbage collector. The compiler enforces a set of rules:

1.  Every value has a variable that is its **owner**.
2.  There can only be **one owner** at a time.
3.  When the owner goes out of scope, the value is **dropped** (its memory is freed).

When you pass a complex type like a 'String' to a function, its ownership is **moved**. The original variable can no longer be used. For simple types like integers, the value is **copied**.

Instead of giving away ownership, you can lend it out by creating a **reference** ('&'). This is called **borrowing**. The compiler's "borrow checker" ensures that references never outlive the data they point to, which eliminates entire classes of bugs.`,
        example: `fn main() {
    // s1 owns a String object
    let s1 = String::from("hello");

    // Ownership of the String is moved into the function.
    // After this call, s1 is no longer valid.
    takes_ownership(s1);
    // println!("{}", s1); // This would be a compile-time error!

    let x = 5;
    // For simple types like i32, the value is copied, not moved.
    // x is still valid after this call.
    makes_copy(x);
    println!("x is still valid: {}", x);
} // x goes out of scope, then nothing happens for s1 as it was moved.

fn takes_ownership(some_string: String) {
    println!("{}", some_string);
} // Here, some_string goes out of scope, its memory is freed.

fn makes_copy(some_integer: i32) {
    println!("{}", some_integer);
} // Here, some_integer goes out of scope.`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Structs and Impl)',
        explanation: `Rust is not a typical object-oriented language, but it has features that provide similar benefits, like encapsulation and polymorphism, in a safe way.

Instead of classes, you group data together using a **'struct'**. To define behavior for a struct, you create an **implementation block** ('impl'). All the functions within an 'impl' block are associated with the struct and are called its **methods**.

The first parameter of a method is always a version of 'self', which represents the instance of the struct the method is being called on. '&self' means the method borrows the instance immutably (it can read the data but not change it), while '&mut self' would mean it borrows it mutably (it can change the data).`,
        example: `struct Rectangle {
    width: u32,
    height: u32,
}

// An implementation block for our Rectangle struct
impl Rectangle {
    // This is a method. It takes an immutable reference to 'self'.
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    // Create an instance of our struct
    let rect1 = Rectangle { width: 30, height: 50 };

    // Call the method on our instance
    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area()
    );
}`
    },
    'file-io': {
        title: 'File I/O',
        explanation: `Rust handles operations that might fail, like File I/O, using a special 'enum' called **'Result<T, E>'**. A 'Result' can be one of two things: 'Ok(T)', containing the successful value (like the file), or 'Err(E)', containing an error.

This system forces you to handle potential errors, leading to more robust programs. You can't just ignore the possibility that a file might not exist. A common way to handle 'Result' is with the '?' operator. If the result is 'Ok', it unwraps the value and continues. If it's 'Err', it immediately returns the error from the current function. This makes error handling clean and explicit.`,
        example: `use std::fs::File;
use std::io::prelude::*;

// The function returns a Result to indicate it might fail
fn main() -> std::io::Result<()> {
    // Create a file and write bytes to it. The '?' will handle any errors.
    let mut file_out = File::create("example.txt")?;
    file_out.write_all(b"Hello from Rust!")?;
    println!("Wrote to file.");

    // Open the same file for reading.
    let mut file_in = File::open("example.txt")?;
    let mut contents = String::new();
    // Read the entire file into a string.
    file_in.read_to_string(&mut contents)?;
    println!("Read from file: {}", contents);

    // If we get here, everything was successful.
    Ok(())
}`
    },
    'data-structures': {
        title: 'Data Structures (Enums and Structs)',
        explanation: `Rust has two incredibly powerful tools for creating custom data types: **'structs'** and **'enums'**.

A **'struct'** lets you group related data together. It's a "product type," meaning an instance of the struct has *all* of its fields (e.g., a 'User' has a name *and* an ID).

An **'enum'** (enumeration) is a "sum type," meaning a value can be *one of* several possible variants. Rust's enums are extremely powerful because each variant can have different data associated with it. This allows you to create very expressive types that represent a set of distinct states. The 'match' control flow construct is often used with enums to execute different code for each variant in a way that the compiler guarantees is exhaustive.`,
        example: `// An enum where each variant can hold different types and amounts of data
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(u8, u8, u8),
}

// A function that uses 'match' to handle each possible variant of Message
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
        explanation: `Rust's approach to algorithms is built on the **'Iterator' trait**. An iterator is any type that can produce a sequence of items. Collections like vectors can be converted into iterators.

Iterators in Rust are **lazy**, which means they don't do any work until you call a "consuming" method on them, like '.collect()' or '.sum()'.

The power of iterators comes from **adaptors**: methods like '.map()', '.filter()', and '.fold()' that you can chain together to build up complex data processing pipelines. This approach is highly efficient because it often avoids creating intermediate collections, and it results in code that is declarative and easy to read.`,
        example: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5];

    // Build a processing pipeline using iterator adaptors
    let sum_of_even_squares: i32 = numbers
        .iter()                // Create an iterator over the vector
        .filter(|&&n| n % 2 == 0) // Keep only the items where the condition is true
        .map(|&n| n * n)       // Apply a transformation to each item
        .sum();                // Consume the iterator by summing the results

    println!("The original vector: {:?}", numbers);
    println!("The sum of the squares of even numbers is: {}", sum_of_even_squares);
}`
    },
    'concurrency': {
        title: 'Concurrency (Threads and Channels)',
        explanation: `Rust's ownership system makes concurrent programming significantly safer than in many other languages, by preventing data races at compile time. A **data race** occurs when multiple threads access the same memory location concurrently, and at least one of them is a write, leading to unpredictable behavior.

You can spawn new threads with 'std::thread::spawn'. To communicate between threads, Rust encourages a message-passing style using **channels**. A channel is a one-way communication pipe with a transmitter ('tx') and a receiver ('rx'). One thread sends data, and another receives it. The ownership system ensures that once you send a value down a channel, you can't accidentally use it again in the sending thread, which prevents many common concurrency bugs.`,
        example: `use std::sync::mpsc; // multiple producer, single consumer channel
use std::thread;

fn main() {
    // Create a new channel
    let (tx, rx) = mpsc::channel();

    // Spawn a new thread. The 'move' keyword moves ownership of 'tx' into the thread.
    thread::spawn(move || {
        let val = String::from("hi from the spawned thread");
        println!("Thread: sending message...");
        tx.send(val).unwrap(); // Send the message. 'val' is now owned by the other thread.
    });

    // In the main thread, wait to receive the message. This call blocks until a message arrives.
    let received = rx.recv().unwrap();
    println!("Main: Got message: '{}'", received);
}`
    },
    'networking': {
        title: 'Networking (Libraries)',
        explanation: `Rust's standard library provides low-level networking types like 'TcpStream', but for high-level protocols like HTTP, the community uses external libraries called **crates**.

The Rust ecosystem for networking is mature and powerful. **'tokio'** is the industry-standard asynchronous runtime that powers most networking applications. On top of this, you'll find popular crates like:
- **'reqwest':** A very convenient and easy-to-use HTTP client.
- **'hyper':** A low-level, fast, and correct HTTP implementation, often used as a foundation for other libraries.
- **'axum', 'actix-web':** Modern, high-performance web frameworks for building servers and APIs.

You manage these dependencies in your project's 'Cargo.toml' file.`,
        example: `// NOTE: This requires adding dependencies to your project's Cargo.toml file:
// [dependencies]
// reqwest = { version = "0.11", features = ["blocking", "json"] }
// serde_json = "1.0"

fn main() -> Result<(), reqwest::Error> {
    println!("Fetching a random public API...");

    // Make a blocking HTTP GET request using the reqwest crate
    let response: serde_json::Value = reqwest::blocking::get("https://api.publicapis.org/random")?
        .json()?; // The '?' handles any potential errors
    
    // Parse the JSON and get a value
    let api_name = response["entries"][0]["API"].as_str().unwrap_or("Unknown");

    println!("Found a random API: {}", api_name);

    Ok(())
}`
    },
    'advanced-language-features': {
        title: 'Advanced Features (Lifetimes)',
        explanation: `**Lifetimes** are a unique and advanced feature of Rust, and they are the final piece of the ownership system that guarantees memory safety. A lifetime annotation is a way of telling the compiler the scope for which a reference is valid.

In most cases, the compiler is smart enough to figure out lifetimes for you through a process called "lifetime elision." However, in some complex situations, like a function that takes multiple references and returns one, you need to help the compiler by adding explicit lifetime annotations (like <'a>).

These annotations don't change how long any of the references live. Instead, they describe the relationships between the lifetimes of multiple references, allowing the borrow checker to verify that the code is safe and will never have a dangling reference.`,
        example: `// This function takes two string slices and returns the longest one.
// The <'a> is a generic lifetime parameter.
// It tells Rust: "The returned reference will be valid for as long as *both*
// of the input references are valid."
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
        // The compiler knows 'result' can't live longer than 'string2'
        result = longest(string1.as_str(), string2.as_str());
        println!("The longest string is '{}'", result);
    } // 'string2' goes out of scope here.
    // println!("The result is {}", result); // This would be a compile-time error!
}`
    },
  },
};
