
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

type ContentItem = {
  type: 'paragraph' | 'code';
  value: string;
};

type LearningContent = {
  [lang in LanguageKey]: {
    [topicSlug: string]: {
      title: string;
      explanation: { 
        subheading: string; 
        content: ContentItem[];
      }[];
      example: string;
    }
  }
};


export const learningContent: LearningContent = {
  c: {
    'hello-world': {
      title: 'Hello, World!',
      explanation: [
        {
          subheading: 'What is "Hello, World!"?',
          content: [
            { type: 'paragraph', value: 'The <code>"Hello, World!"</code> program is a classic tradition in computer programming. It\'s often the very first program a developer writes in a new language. Its purpose is simple: to print the phrase "Hello, World!" to the screen. This confirms that your environment is set up correctly and you can run a basic program.' },
          ]
        },
        {
          subheading: 'The Code Explained',
          content: [
            { type: 'paragraph', value: 'In C, we need to tell our program to use a pre-existing "library" of code for input and output. We do this with <code>#include &lt;stdio.h&gt;</code>. This line gives us access to tools like the <code>printf</code> function.' },
            { type: 'paragraph', value: 'Every executable C program starts running in a function called <code>main</code>. The <code>printf</code> function then "prints" the text inside the quotes to the console. The <code>\\n</code> is a special character that means "new line," which moves the cursor down for any subsequent output.' }
          ]
        }
      ],
      example: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [
        {
            subheading: 'What is a Variable?',
            content: [
              { type: 'paragraph', value: 'Imagine you need to store a piece of information in a program, like a person\'s age. A <code>variable</code> is a name you give to a storage location in the computer\'s memory where you can keep that information. By using a name (like <code>userAge</code>), you make it easy to refer back to that piece of data later in your code.' }
            ]
        },
        {
            subheading: 'Declaring a Variable',
            content: [
              { type: 'paragraph', value: 'Before you can use a variable in C, you must <code>declare</code> it. A declaration tells the computer two important things: the variable\'s name and its <code>data type</code> (what kind of data it will hold). For example, to declare a variable for storing a whole number (an integer), you would write:' },
              { type: 'code', value: 'int age;'},
              { type: 'paragraph', value: 'This tells the C compiler, "I\'m going to need a spot in memory to hold an integer, and I want to call it \'age\'."' }
            ]
        },
        {
            subheading: 'Assigning a Value',
            content: [
              { type: 'paragraph', value: 'After declaring a variable, you can give it a value using the assignment operator, which is the equals sign (<code>=</code>). For example: <code>age = 30;</code>. It\'s very common to declare and assign a value in a single step, which is called initialization:'},
              { type: 'code', value: 'int age = 30;'}
            ]
        },
        {
            subheading: 'Common Data Types',
            content: [
              { type: 'paragraph', value: 'C has several fundamental data types: <ul><li><code>int</code>: Used for whole numbers (e.g., -5, 0, 42).</li><li><code>float</code>: Used for single-precision decimal numbers (e.g., 3.14, -0.5).</li><li><code>double</code>: Used for double-precision decimal numbers, which are more precise than floats.</li><li><code>char</code>: Used for single characters (e.g., \'A\', \'$\').</li></ul>Choosing the right data type is important for memory efficiency and correctness.' }
            ]
        }
      ],
      example: `#include <stdio.h>

int main() {
    // Declare an integer variable and assign it a value.
    int age = 30;
    
    // Declare a float (decimal number) variable.
    float price = 19.99;
    
    // Declare a character variable.
    char grade = 'A';

    // To print variables, we use format specifiers inside the string.
    // %d is for integers, %.2f is for floats with 2 decimal places, %c is for characters.
    printf("Age: %d\\n", age);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);

    return 0;
}`,
    },
    'operators': {
        title: 'Operators',
        explanation: [
            {
                subheading: 'What are Operators?',
                content: [
                  { type: 'paragraph', value: '<code>Operators</code> are special symbols that tell the computer to perform specific mathematical or logical operations. They are the building blocks of most calculations and decisions in your code.' }
                ]
            },
            {
                subheading: 'Arithmetic Operators',
                content: [
                  { type: 'paragraph', value: 'These are used for basic math. The most common are: <ul><li><code>+</code> (addition)</li><li><code>-</code> (subtraction)</li><li><code>*</code> (multiplication)</li><li><code>/</code> (division)</li></ul>A less common but useful one is the <code>%</code> (modulus) operator, which gives you the remainder of a division.' },
                  { type: 'code', value: 'int remainder = 10 % 3; // remainder is 1' }
                ]
            },
            {
                subheading: 'Relational Operators',
                content: [
                  { type: 'paragraph', value: 'These are used to compare two values. They include <code>==</code> (is equal to), <code>!=</code> (is not equal to), <code>&gt;</code> (greater than), and <code>&lt;</code> (less than). These comparisons always produce a result of either <code>1</code> (true) or <code>0</code> (false) in C.' }
                ]
            }
        ],
        example: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 4;
    
    // Arithmetic operations
    int sum = a + b;      // sum is 14
    int remainder = a % b;  // remainder is 2

    printf("Sum: %d\\n", sum);
    printf("Remainder: %d\\n", remainder);

    // Relational operation
    // The expression 'a > b' evaluates to 1 (true)
    int is_a_greater = a > b; 
    printf("Is a > b? %d\\n", is_a_greater);

    return 0;
}`
    },
    'conditional-statements': {
        title: 'Conditional Statements',
        explanation: [
            {
                subheading: 'Making Decisions in Code',
                content: [
                  { type: 'paragraph', value: 'How can a program make decisions? It uses conditional statements. This allows you to run different pieces of code depending on whether a certain condition is true or false. This is the foundation of making your programs "smart".' }
                ]
            },
            {
                subheading: 'The `if` Statement',
                content: [
                  { type: 'paragraph', value: 'The most fundamental conditional statement is the <code>if</code> statement. You provide it a condition in parentheses. If that condition evaluates to true (any non-zero value in C), the code block in the curly braces <code>{}</code> is executed. If the condition is false, the block is skipped entirely.' },
                  { type: 'code', value: `int temperature = 25;
if (temperature > 20) {
    printf("It's a warm day!\\n");
}` }
                ]
            },
            {
                subheading: 'Adding Alternatives with `else`',
                content: [
                  { type: 'paragraph', value: 'You can add an <code>else</code> block, which provides an alternative set of code to run if the <code>if</code> condition is false. This creates an "either/or" choice in your code.' }
                ]
            },
            {
                subheading: 'Chaining Conditions with `else if`',
                content: [
                  { type: 'paragraph', value: 'For more complex decisions with multiple possibilities, you can chain conditions together using <code>else if</code>. The program checks each condition in order. As soon as it finds one that is true, it runs that block of code and skips the rest of the chain.' }
                ]
            }
        ],
        example: `#include <stdio.h>

int main() {
    int score = 85;

    // The program checks this first. 85 is not >= 90, so this condition is false.
    if (score >= 90) {
        printf("Grade: A\\n");
    // Since the first condition was false, it checks this one. 85 is >= 80, so this is true.
    } else if (score >= 80) {
        // This code runs, and the rest of the if-else chain is skipped.
        printf("Grade: B\\n");
    // This block is never reached.
    } else {
        printf("Grade: C or lower\\n");
    }

    return 0;
}`
    },
    'loops': {
        title: 'Loops',
        explanation: [{
            subheading: 'What are Loops?',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is a control structure used to repeat a block of code as long as a specified condition is true. This saves you from writing the same code over and over again.' }
            ]
        },{
            subheading: 'The `for` Loop',
            content: [
              { type: 'paragraph', value: 'The <code>for</code> loop is ideal when you know in advance how many times you want to execute the loop. It has three parts separated by semicolons: <br>1. Initialization: Runs once at the very beginning (e.g., <code>int i = 0</code>).<br>2. Condition: Checked before each loop iteration. If it\'s true, the loop runs.<br>3. Increment: Runs at the end of each loop iteration (e.g., <code>i++</code>).' }
            ]
        },{
            subheading: 'The `while` Loop',
            content: [
              { type: 'paragraph', value: 'The <code>while</code> loop is simpler. It just checks a condition. If the condition is true, it runs the code block. It\'s up to you to make sure something inside the loop eventually makes the condition false, otherwise it will run forever!' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    printf("For loop from 1 to 3:\\n");
    // 1. Set i to 1.  2. Loop as long as i <= 3.  3. Add 1 to i after each loop.
    for (int i = 1; i <= 3; i++) {
        printf("i is now %d\\n", i);
    }

    printf("\\nWhile loop counting down from 3:\\n");
    int j = 3;
    while (j > 0) {
        printf("j is now %d\\n", j);
        j = j - 1; // Decrement j to eventually end the loop.
    }

    return 0;
}`
    },
    'functions': {
        title: 'Functions',
        explanation: [{
            subheading: 'What are Functions?',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a self-contained block of code that performs a specific task. Using functions helps you break a large program into smaller, more manageable pieces. This makes your code easier to read, test, and reuse.' }
            ]
        },{
            subheading: 'Anatomy of a Function',
            content: [
              { type: 'paragraph', value: 'A function definition has a few key parts:<br>1. Return Type: The data type of the value the function will send back (e.g., <code>int</code>). Use <code>void</code> if it returns nothing.<br>2. Function Name: A name you choose for the function.<br>3. Parameters: A list of variables in parentheses that the function accepts as input.<br>4. Body: The code inside curly braces <code>{}</code> that performs the task.' }
            ]
        },{
            subheading: 'Returning a Value',
            content: [
              { type: 'paragraph', value: 'The <code>return</code> statement sends a value back to the code that called the function.' }
            ]
        }],
        example: `#include <stdio.h>

// This function is named 'add'. It accepts two integer parameters, 'a' and 'b'.
// It returns a value of type 'int'.
int add(int a, int b) {
    int sum = a + b;
    return sum; // Send the result back.
}

int main() {
    // We "call" the function and store its return value in a variable.
    int result = add(5, 3); 
    printf("The result of the add function is: %d\\n", result);
    return 0;
}`
    },
    'arrays-lists': {
        title: 'Arrays',
        explanation: [{
            subheading: 'What are Arrays?',
            content: [
              { type: 'paragraph', value: 'An <code>array</code> is a data structure that can store a fixed-size collection of elements of the same data type. Think of it as a numbered list of boxes, where each box holds the same kind of item.' }
            ]
        },{
            subheading: 'Declaring an Array',
            content: [
              { type: 'paragraph', value: 'When you declare an array, you specify the data type of its elements and the number of elements it can hold in square brackets <code>[]</code>. For example, <code>int scores[5];</code> creates an array that can hold 5 integers.' }
            ]
        },{
            subheading: 'Accessing Elements',
            content: [
              { type: 'paragraph', value: 'You access individual elements in an array using an <code>index</code>. The most important thing to remember is that indexing starts at <code>0</code>. So, in an array of 5 elements, the first element is at index <code>0</code> and the last element is at index <code>4</code>.' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    // Declare an array of 5 integers and initialize it with values.
    int numbers[5] = {10, 20, 30, 40, 50};

    // Access the element at index 2 (the third element).
    int third_number = numbers[2];
    printf("The third element is: %d\\n", third_number);

    // Change the value of the first element (at index 0).
    numbers[0] = 5;
    printf("The first element is now: %d\\n", numbers[0]);

    // You can use a loop to iterate over the array elements.
    for (int i = 0; i < 5; i++) {
        printf("Element at index %d is %d\\n", i, numbers[i]);
    }

    return 0;
}`
    },
    'strings': {
      title: 'Strings',
      explanation: [{
          subheading: 'Strings in C',
          content: [
            { type: 'paragraph', value: 'In C, a <code>string</code> is not a built-in data type. Instead, it\'s implemented as an <code>array of characters</code>. To signify the end of the string, C uses a special character called the <code>null character</code>, which is written as <code>\'\\0\'</code>.' }
          ]
      },{
          subheading: 'Null Terminator',
          content: [
            { type: 'paragraph', value: 'So, when you create the string "Hello", the computer stores it in memory as an array of 6 characters: <code>\'H\', \'e\', \'l\', \'l\', \'o\', \'\\0\'</code>. This null terminator is very important because it\'s how functions that work with strings know where they end.' }
          ]
      },{
          subheading: 'String Library',
          content: [
            { type: 'paragraph', value: 'Because strings are arrays, you need to use functions from the <code>&lt;string.h&gt;</code> library to work with them. For example, you can\'t assign one string to another with <code>=</code>; you must use the <code>strcpy</code> (string copy) function.' }
          ]
      }],
      example: `#include <stdio.h>
#include <string.h> // Include the string library for functions like strcpy and strlen

int main() {
    // Declare a character array to hold a string.
    // Make sure it's large enough for the text and the null terminator!
    char greeting[20];

    // Copy the string "Hello" into our array.
    strcpy(greeting, "Hello");

    printf("%s\\n", greeting);
    
    // strlen() returns the length of the string, not counting the null terminator.
    printf("Length of the string: %zu\\n", strlen(greeting));
    
    return 0;
}`
    },
    'pointers-memory': {
        title: 'Pointers & Memory',
        explanation: [{
            subheading: 'Memory Address',
            content: [
              { type: 'paragraph', value: 'Every variable in your program is stored at a specific location in the computer\'s memory. This location is known as its <code>memory address</code>. A <code>pointer</code> is a special kind of variable that doesn\'t store a normal value like a number; instead, it stores a memory address. It "points" to where another variable lives.' }
            ]
        },{
            subheading: 'Address-of Operator',
            content: [
              { type: 'paragraph', value: 'To get the memory address of a variable, you use the "address-of" operator, which is an ampersand (<code>&</code>). To declare a pointer variable, you use an asterisk (<code>*</code>). For example, <code>int *p_number;</code> declares a pointer that is designed to store the address of an integer.' }
            ]
        },{
            subheading: 'Dereferencing',
            content: [
              { type: 'paragraph', value: 'To get the value that a pointer is pointing to, you use the asterisk again. This is called "dereferencing" the pointer. Pointers are a very powerful but advanced feature, essential for many complex tasks in C.' }
            ]
        }],
        example: `#include <stdio.h>

int main() {
    int age = 30;
    // Declare a pointer 'p_age' and assign it the memory address of 'age'.
    int *p_age = &age;

    printf("The value of the 'age' variable is: %d\\n", age);
    printf("The memory address where 'age' is stored is: %p\\n", &age);
    printf("The value of the 'p_age' pointer is: %p\\n", p_age);
    
    // Dereference the pointer to get the value it points to.
    printf("The value at the address pointed to by p_age is: %d\\n", *p_age);
    
    return 0;
}`
    },
    'object-oriented-programming': {
      title: 'Object-Oriented Concepts in C',
      explanation: [{
          subheading: 'Procedural Language',
          content: [
            { type: 'paragraph', value: 'C is primarily a <code>procedural</code> language, which means it focuses on procedures or functions. It does not have built-in support for classes and objects like C++ or Python. However, it provides a feature called a <code>struct</code> (structure) that allows us to simulate some object-oriented principles.' }
          ]
      },{
          subheading: 'Structs',
          content: [
            { type: 'paragraph', value: 'A <code>struct</code> lets you group different variables together into a single, custom data type. This is similar to defining the data members (or attributes) of a class. For example, you could create a <code>Car</code> struct that bundles together an integer for its year and another for its mileage.' }
          ]
      },{
          subheading: 'Simulating Methods',
          content: [
            { type: 'paragraph', value: 'To simulate methods (the behaviors of an object), you can create functions that accept a pointer to your struct as an argument. These functions can then operate on the data within that specific struct instance, mimicking the behavior of an object\'s method.' }
          ]
      }],
      example: `#include <stdio.h>

// Define a new data type called 'Car' using a struct.
typedef struct {
    int year;
    int mileage;
} Car;

// This function acts like a "method" for our Car type.
// It takes a pointer to a specific Car instance so it can modify it.
void drive(Car *c, int miles) {
    // The -> operator is used to access members of a struct through a pointer.
    c->mileage += miles;
}

int main() {
    // Create an "instance" of our Car type.
    Car my_car = {2021, 15000};

    printf("Initial mileage: %d\\n", my_car.mileage);
    
    // Call the function, passing the address of our instance.
    drive(&my_car, 250);
    
    printf("Mileage after driving: %d\\n", my_car.mileage);
    
    return 0;
}`
    },
    'file-io': {
      title: 'File I/O',
      explanation: [{
          subheading: 'File I/O',
          content: [
            { type: 'paragraph', value: 'So far, all our data disappears when the program ends. To store information permanently, we need to save it to a <code>file</code>. File I/O (Input/Output) in C allows your program to read from and write to files on your computer.' }
          ]
      },{
          subheading: 'FILE Pointer',
          content: [
            { type: 'paragraph', value: 'The process involves using a special type of pointer called a <code>FILE</code> pointer. Think of it as a bookmark that keeps track of which file you\'re working with.' }
          ]
      },{
          subheading: 'File Operations',
          content: [
            { type: 'paragraph', value: '1.  <strong>Open:</strong> You use the <code>fopen()</code> function to open a file. You tell it the file\'s name and the "mode" you want to open it in (e.g., <code>"r"</code> for read, <code>"w"</code> for write). If successful, it returns a <code>FILE</code> pointer.<br>2.  <strong>Read/Write:</strong> Once the file is open, you use functions like <code>fprintf()</code> (to write formatted text to the file) or <code>fscanf()</code> (to read formatted text from it).<br>3.  <strong>Close:</strong> This is very important! When you\'re done, you must use <code>fclose()</code> with the file pointer. This saves all your changes and releases the file.' }
          ]
      }],
      example: `#include <stdio.h>

int main() {
    // Declare a file pointer.
    FILE *pFile;

    // 1. Open a file named "example.txt" in "write" mode.
    pFile = fopen("example.txt", "w");
    
    // Always check if the file was opened successfully.
    if (pFile != NULL) {
        // 2. Write to the file.
        fprintf(pFile, "Hello from C!\\nThis is the second line.\\n");
        // 3. Close the file.
        fclose(pFile);
        printf("Wrote to file successfully.\\n");
    } else {
        printf("Error: Could not open file for writing!\\n");
        return 1; // Indicate an error occurred.
    }

    return 0;
}`
    },
    'data-structures': {
      title: 'Data Structures (Structs)',
      explanation: [{
          subheading: 'Data Structures',
          content: [
            { type: 'paragraph', value: 'A <code>data structure</code> is a way of organizing and storing data so that it can be accessed and used efficiently. You\'ve already used a basic data structure: the array. A more versatile tool in C for creating custom data structures is the <code>struct</code>.' }
          ]
      },{
          subheading: 'Structs',
          content: [
            { type: 'paragraph', value: 'A <code>struct</code> (or structure) lets you group multiple related variables, which can even be of different types, into a single, logical unit. Imagine you want to store information about a student. A student has a name (a character array), an ID (an integer), and a GPA (a float). Instead of tracking three separate variables, you can create a single <code>Student</code> struct that holds all three pieces of information together. This makes your code much cleaner and more organized.' }
          ]
      }],
      example: `#include <stdio.h>
#include <string.h>

// Define the blueprint for a Student data structure.
struct Student {
    char name[50];
    int studentID;
    float gpa;
};

int main() {
    // Create a variable (an "instance") of our new Student type.
    struct Student student1;

    // Assign values to the member variables using the dot (.) operator.
    strcpy(student1.name, "John Doe");
    student1.studentID = 12345;
    student1.gpa = 3.8;

    // Access the members to print them.
    printf("Student Name: %s\\n", student1.name);
    printf("Student ID: %d\\n", student1.studentID);
    printf("Student GPA: %.2f\\n", student1.gpa);

    return 0;
}`
    },
    'algorithms': {
        title: 'Algorithms (Sorting)',
        explanation: [{
            subheading: 'Algorithms',
            content: [
              { type: 'paragraph', value: 'An <code>algorithm</code> is a well-defined, step-by-step procedure for solving a problem. You use algorithms all the time in daily life, like following a recipe to cook. In computer science, we design algorithms to perform tasks like searching for data or sorting it into a specific order.' }
            ]
        },{
            subheading: 'Bubble Sort',
            content: [
              { type: 'paragraph', value: 'A classic sorting algorithm that\'s great for beginners is <code>Bubble Sort</code>. While it\'s not the most efficient for large lists, its logic is straightforward. It repeatedly steps through the list, compares each pair of adjacent items, and swaps them if they are in the wrong order. This process is repeated until the list is fully sorted. It\'s called "Bubble Sort" because the smaller or larger elements "bubble" up to their correct position in the list.' }
            ]
        }],
        example: `#include <stdio.h>

// A helper function to swap the values of two integers.
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

// The Bubble Sort algorithm function.
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            // If the element is greater than the next one, swap them.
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
    
    printf("Sorted array: ");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    
    return 0;
}`
    },
    'concurrency': {
        title: 'Concurrency',
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Normally, your program executes instructions one after another in a single sequence. But modern computers have multiple processor cores, allowing them to do many things at once. <code>Concurrency</code> is the concept of having multiple tasks running in overlapping time periods.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'In C, this is often achieved using <code>threads</code>. A thread is like a lightweight, mini-program that runs within your main program. Each thread can execute a different function simultaneously. The operating system manages these threads, switching between them rapidly to give the illusion they are running in parallel.' }
            ]
        },{
            subheading: 'Synchronization',
            content: [
              { type: 'paragraph', value: 'This is an advanced topic because when you have multiple threads accessing the same memory (e.g., the same variable), you must be very careful to prevent them from interfering with each other. This often requires using synchronization tools like mutexes.' }
            ]
        }],
        example: `#include <stdio.h>
#include <pthread.h> // You may need to link with -lpthread when compiling

// This is the function that our new thread will execute.
void *thread_function(void *arg) {
    printf("This message is printed from the new thread.\\n");
    return NULL;
}

int main() {
    // Declare a variable to hold our thread's ID.
    pthread_t my_thread;

    printf("Main program: creating a new thread.\\n");

    // Create a new thread that starts execution in 'thread_function'.
    pthread_create(&my_thread, NULL, thread_function, NULL);

    // Wait for the new thread to finish before the main program exits.
    pthread_join(my_thread, NULL);

    printf("Main program: the new thread has finished.\\n");
    return 0;
}`
    },
    'networking': {
        title: 'Networking (Sockets)',
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Networking allows your program to communicate with other programs over a network, like the internet. This is how web browsers talk to web servers, or how chat applications send messages.' }
            ]
        },{
            subheading: 'Sockets',
            content: [
              { type: 'paragraph', value: 'The fundamental building block for network communication in C is the <code>socket</code>. A socket is an endpoint for communication that you can create in your program. Think of it like a telephone jack on the wall. Your program can "plug into" this socket to send or receive data.' }
            ]
        },{
            subheading: 'Socket Programming',
            content: [
              { type: 'paragraph', value: 'Socket programming is a very low-level and complex topic. It involves creating a socket, connecting it to a specific IP address and port number of a server, and then sending and receiving raw bytes of data. While powerful, it requires careful management of many details.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Preprocessor',
            content: [
              { type: 'paragraph', value: 'The C <code>preprocessor</code> is a program that runs before the actual compiler. It scans your code for special directives that start with a \'#\' symbol. One of its most common features is the <code>macro</code>, created with <code>#define</code>.' }
            ]
        },{
            subheading: 'Macros',
            content: [
              { type: 'paragraph', value: 'A macro is essentially a find-and-replace rule. You can define a name to represent a constant value. For example, <code>#define PI 3.14159</code>. Every time the preprocessor sees <code>PI</code> in your code, it will replace it with <code>3.14159</code> before the compiler even sees it.' }
            ]
        },{
            subheading: 'Function-like Macros',
            content: [
              { type: 'paragraph', value: 'You can also create function-like macros that take arguments. This can be a way to create very short, fast operations. However, they must be used with care, because it\'s a simple text replacement. If you\'re not careful with parentheses, you can get unexpected results from the order of operations.' }
            ]
        }],
        example: `#include <stdio.h>

// A macro to define a constant value for PI.
#define PI 3.14159

// A function-like macro to calculate the square of a number.
// The extra parentheses around 'x' are very important for safety!
#define SQUARE(x) ((x) * (x))

int main() {
    int radius = 5;
    double area = PI * SQUARE(radius);
    printf("Area of circle with radius %d is %.2f\\n", radius, area);

    // This shows why the extra parentheses matter:
    // SQUARE(2+3) expands to ((2+3) * (2+3)), correctly calculating 5*5=25.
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
      explanation: [{
          subheading: 'Printing in Python',
          content: [
            { type: 'paragraph', value: 'In Python, printing "Hello, World!" to the screen is famously straightforward. You use the built-in <code>print()</code> function.' }
          ]
      },{
          subheading: 'Functions and Strings',
          content: [
            { type: 'paragraph', value: 'A <code>function</code> is a named block of code that performs a specific task. <code>print()</code> is a function provided by Python whose job is to display things on the console. The text you want to display, called a <code>string</code>, is placed inside the parentheses. In Python, you can enclose strings in either single quotes (<code>\'\'</code>) or double quotes (<code>""</code>). Python is designed to be readable and simple, which is why this common first step is so easy.' }
          ]
      }],
      example: `# This is a comment in Python. The computer ignores it.
print("Hello, World!")`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [{
          subheading: 'Variables',
          content: [
            { type: 'paragraph', value: 'A <code>variable</code> is a name you give to a piece of data you want to store and use later. Think of it as a label you stick on a value. To create one in Python, you just pick a name and use the equals sign (<code>=</code>) to assign it a value.' }
          ]
      },{
          subheading: 'Dynamic Typing',
          content: [
            { type: 'paragraph', value: 'Python is <code>dynamically typed</code>, which is a fancy way of saying you don\'t have to tell Python what kind of data you\'re storing. It figures it out automatically. For example, if you write <code>age = 30</code>, Python knows \'age\' holds an integer.' }
          ]
      },{
          subheading: 'Common Data Types',
          content: [
            { type: 'paragraph', value: 'The most common <code>data types</code> are: <ul><li><code>str</code>: For text, like "Alice".</li><li><code>int</code>: For whole numbers, like 30.</li><li><code>float</code>: For decimal numbers, like 19.99.</li><li><code>bool</code>: For representing only <code>True</code> or <code>False</code>.</li></ul>' }
          ]
      }],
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
        explanation: [{
            subheading: 'Operators',
            content: [
              { type: 'paragraph', value: '<code>Operators</code> are special symbols that perform operations on values and variables.' }
            ]
        },{
            subheading: 'Arithmetic Operators',
            content: [
              { type: 'paragraph', value: '<code>Arithmetic Operators</code> perform standard math calculations: <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), and <code>**</code> (exponent, or "to the power of"). The <code>%</code> (modulus) operator gives you the remainder of a division.' }
            ]
        },{
            subheading: 'Comparison and Logical Operators',
            content: [
              { type: 'paragraph', value: '<code>Comparison Operators</code> compare two values and give you a Boolean (<code>True</code> or <code>False</code>) result. They include <code>==</code> (equal to), <code>!=</code> (not equal to), <code>&gt;</code> (greater than), and <code>&lt;</code> (less than).<br><code>Logical Operators</code> combine Boolean values. The main ones are <code>and</code> (returns <code>True</code> only if both sides are true), <code>or</code> (returns <code>True</code> if at least one side is true), and <code>not</code> (flips <code>True</code> to <code>False</code> and <code>False</code> to <code>True</code>).' }
            ]
        }],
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
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: '<code>Conditional statements</code> allow your program to make decisions. They let you run specific blocks of code only if a certain condition is true. In Python, this is done with <code>if</code>, <code>elif</code> (short for "else if"), and <code>else</code>.' }
            ]
        },{
            subheading: 'If, Elif, Else',
            content: [
              { type: 'paragraph', value: 'The program checks the condition next to <code>if</code>. If it\'s <code>True</code>, the indented code block below it is executed, and the rest of the <code>elif</code>/<code>else</code> blocks are skipped. If it\'s <code>False</code>, it moves down to the first <code>elif</code> and checks its condition. The <code>else</code> block at the end is a default; its code runs only if all the conditions above it were <code>False</code>.' }
            ]
        },{
            subheading: 'Indentation',
            content: [
              { type: 'paragraph', value: '<strong>Indentation is very important in Python!</strong> The spaces at the beginning of the line tell Python which code belongs to the <code>if</code>, <code>elif</code>, or <code>else</code> block.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is a way to repeat a block of code multiple times.' }
            ]
        },{
            subheading: 'For Loops',
            content: [
              { type: 'paragraph', value: 'The <code>for</code> loop in Python is the most common. It\'s used for iterating over a sequence, which can be a list of items, a string of characters, or a range of numbers. For each item in the sequence, it runs the indented code block.' }
            ]
        },{
            subheading: 'While Loops',
            content: [
              { type: 'paragraph', value: 'The <code>while</code> loop is used to repeat a block of code as long as a certain condition is <code>True</code>. The loop will keep running until the condition becomes <code>False</code>. It\'s important to make sure that something inside the loop eventually changes the condition, otherwise you\'ll create an infinite loop!' }
            ]
        }],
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
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a reusable block of code that performs a specific task. You give it a name, and you can "call" it whenever you need it, which saves you from writing the same code over and over again.' }
            ]
        },{
            subheading: 'Defining a Function',
            content: [
              { type: 'paragraph', value: 'You define a function using the <code>def</code> keyword. A function can accept input values, called <code>parameters</code> (or arguments), which you list inside the parentheses. It can also produce an output value using the <code>return</code> keyword. When a function returns a value, you can store that result in a variable.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Lists',
            content: [
              { type: 'paragraph', value: 'The most common way to store a collection of items in Python is by using a <code>list</code>. A list is an ordered, changeable collection of items. This means you can add, remove, and change items after the list has been created. Lists are written with square brackets <code>[]</code>, with items separated by commas.' }
            ]
        },{
            subheading: 'Indexing',
            content: [
              { type: 'paragraph', value: 'The items in a list are <code>indexed</code>, meaning they have a position number. The first item is at index <code>0</code>, the second at index <code>1</code>, and so on. You can access an item by using its index in square brackets.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Strings',
            content: [
              { type: 'paragraph', value: 'A <code>string</code> is a sequence of characters, used to represent text. In Python, strings are <code>immutable</code>, which means they cannot be changed after they are created. Any "change," like converting to uppercase, actually creates a brand new string.' }
            ]
        },{
            subheading: 'String Methods',
            content: [
              { type: 'paragraph', value: 'Python has many built-in <code>methods</code> (functions that belong to an object) that you can use on strings. For example, <code>.upper()</code> creates an all-uppercase version, <code>.replace()</code> creates a new string with substitutions, and <code>len()</code> (a general function, not a method) can tell you how many characters are in a string.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Memory Management',
            content: [
              { type: 'paragraph', value: 'Python manages memory for you automatically, so you don\'t use pointers like you do in C. Instead, Python variables work as <code>references</code>, or labels pointing to objects in memory.' }
            ]
        },{
            subheading: 'References',
            content: [
              { type: 'paragraph', value: 'When you write <code>a = [1, 2, 3]</code>, you create a list object, and the variable \'a\' becomes a reference to it. If you then write <code>b = a</code>, you are <strong>not</strong> making a copy of the list. You are creating a second reference, \'b\', that points to the <em>exact same</em> list object.' }
            ]
        },{
            subheading: 'Mutable vs Immutable',
            content: [
              { type: 'paragraph', value: 'This is important for <code>mutable</code> objects (like lists), because if you change the list using \'b\' (e.g., <code>b.append(4)</code>), you will see that change when you look at \'a\'. <code>Immutable</code> objects (like numbers and strings) don\'t have this issue, because any "change" actually creates a new object with a new reference.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: '<code>Object-Oriented Programming</code> (OOP) is a way of modeling real-world things in your code. In Python, you can define your own custom object types using a <code>class</code>. A class is like a blueprint for creating objects.' }
            ]
        },{
            subheading: 'Classes',
            content: [
              { type: 'paragraph', value: 'For example, you could create a <code>Dog</code> class. The blueprint would define the data that every dog has (its <code>attributes</code>, like \'name\' and \'age\') and the things every dog can do (its <code>methods</code>, like \'bark()\').' }
            ]
        },{
            subheading: 'Constructor',
            content: [
              { type: 'paragraph', value: 'The <code>__init__()</code> method is a special method called the <code>constructor</code>. It runs automatically when you create a new object from the class. The <code>self</code> parameter refers to the specific object instance being created, allowing you to set its unique attributes.' }
            ]
        }],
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
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'To save data permanently, you need to write it to a file. Python makes this easy. The recommended way to work with files is using a <code>with</code> statement. This is great because it automatically closes the file for you when you\'re done, even if errors happen.' }
            ]
        },{
            subheading: 'File Modes',
            content: [
              { type: 'paragraph', value: 'You use the <code>open()</code> function, giving it the filename and a "mode". The most common modes are: <ul><li><code>\'r\'</code> for reading from the file.</li><li><code>\'w\'</code> for writing to the file (be careful, this will erase any existing content!).</li><li><code>\'a\'</code> for appending to the file (adds new content to the end).</li></ul>' }
            ]
        },{
            subheading: 'File Object Methods',
            content: [
              { type: 'paragraph', value: 'Inside the <code>with</code> block, you get a file object that has methods like <code>.read()</code> to get the content, or <code>.write()</code> to put new content into the file.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Dictionaries',
            content: [
              { type: 'paragraph', value: 'Besides lists, Python\'s most important built-in data structure is the <code>dictionary</code> (<code>dict</code>). A dictionary is an unordered collection of <code>key-value pairs</code>. Think of it like a real dictionary: you look up a word (the key) to find its definition (the value).' }
            ]
        },{
            subheading: 'Key-Value Pairs',
            content: [
              { type: 'paragraph', value: 'Dictionaries are created with curly braces <code>{}</code>. Each item consists of a unique key, a colon, and a value. They are incredibly useful for storing related pieces of information, like a user\'s profile. You can easily access, add, or change a value by using its key in square brackets.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Algorithms',
            content: [
              { type: 'paragraph', value: 'An <code>algorithm</code> is a set of instructions for solving a problem. Searching for a specific item in a collection is a common problem solved by algorithms.' }
            ]
        },{
            subheading: 'Linear Search',
            content: [
              { type: 'paragraph', value: 'The simplest search algorithm is the <code>Linear Search</code>. It works just like you would expect: it starts at the beginning of a list and checks each item, one by one, until it finds the target value. If it finds the item, it returns its position (index). If it gets to the end of the list without finding the item, it indicates that the item wasn\'t found. While simple to understand, it can be slow for very large lists.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: '<code>Concurrency</code> is about making a program do multiple things at the same time. This is especially useful for tasks that involve waiting, like downloading a file from the internet. While your program is waiting for the download to finish, it could be doing other work, like keeping the user interface responsive.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'In Python, a common way to achieve this is with <code>threads</code>. A thread is like a separate worker that can run a function on its own timeline. You can start multiple threads to handle multiple tasks concurrently.' }
            ]
        },{
            subheading: 'Global Interpreter Lock',
            content: [
              { type: 'paragraph', value: 'Due to a feature in standard Python called the Global Interpreter Lock (GIL), threading is best used for I/O-bound tasks (tasks that involve waiting for input/output). For tasks that require heavy calculations on multiple CPU cores at once, Python\'s \'multiprocessing\' module is a better choice.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Networking is how programs communicate over the internet. A very common networking task is making HTTP requests to get information from websites and APIs (Application Programming Interfaces).' }
            ]
        },{
            subheading: 'Requests Library',
            content: [
              { type: 'paragraph', value: 'While Python has built-in libraries for this, the third-party <code>requests</code> library is the standard choice because it\'s so powerful and easy to use. With \'requests\', you can fetch the content of a webpage or get data from an API with a single line of code.' }
            ]
        },{
            subheading: 'Installation',
            content: [
              { type: 'paragraph', value: 'Note: \'requests\' is not part of the standard Python library, so you need to install it first in your environment, usually with the command: <code>pip install requests</code>.' }
            ]
        }],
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
        explanation: [{
            subheading: 'List Comprehensions',
            content: [
              { type: 'paragraph', value: 'Python has many features that allow you to write powerful code very concisely. One of the most popular is the <code>list comprehension</code>. It\'s a shorter, more readable way to create a new list based on an existing one.' }
            ]
        },{
            subheading: 'Syntax',
            content: [
              { type: 'paragraph', value: 'Instead of writing a \'for\' loop to create a list, you can do it all in one line inside square brackets. The syntax is: <code>[expression for item in iterable]</code>. You can even add an \'if\' condition at the end to filter items. This is often more efficient and is considered more "Pythonic" (the idiomatic way of writing Python code) than a standard loop.' }
            ]
        }],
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
      explanation: [{
          subheading: 'Hello, World!',
          content: [
            { type: 'paragraph', value: 'C++ is a powerful language that builds upon C. Its "Hello, World!" program uses the C++ standard library\'s stream-based input/output, which you access by including <code>&lt;iostream&gt;</code>.' }
          ]
      },{
          subheading: 'Standard Output Stream',
          content: [
            { type: 'paragraph', value: 'Instead of a function like \'printf\', C++ uses an object called <code>std::cout</code> (character output stream). You use the <code>&lt;&lt;</code> operator, called the stream insertion operator, to send data "into" the stream, which then displays it on the console. <code>std::endl</code> is used to add a newline character and ensure the output is displayed immediately. The <code>std::</code> prefix means that \'cout\' and \'endl\' are part of the standard (<code>std</code>) namespace, which helps organize code.' }
          ]
      }],
      example: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,
    },
    'variables-data-types': {
      title: 'Variables & Data Types',
      explanation: [{
          subheading: 'Statically-Typed',
          content: [
            { type: 'paragraph', value: 'Like in C, C++ is <code>statically-typed</code>, meaning you must declare the data type of a variable when you create it. A variable is a named location in memory for storing data.' }
          ]
      },{
          subheading: 'Data Types',
          content: [
            { type: 'paragraph', value: 'C++ uses the same basic data types as C (<code>int</code> for integers, <code>float</code> for decimals, <code>char</code> for single characters), but adds some new ones. A very important addition is the <code>bool</code> type, which can hold only the values <code>true</code> or <code>false</code>.' }
          ]
      },{
          subheading: 'String Class',
          content: [
            { type: 'paragraph', value: 'Furthermore, the C++ standard library provides a powerful <code>std::string</code> class. This is the modern way to work with text, as it\'s much safer and easier than the character arrays used in C. To use it, you must include the <code>&lt;string&gt;</code> header.' }
          ]
      }],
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
        explanation: [{
            subheading: 'Operators',
            content: [
              { type: 'paragraph', value: 'C++ uses the same familiar operators as C for arithmetic (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>), comparison (<code>==</code>, <code>&gt;</code>, <code>&lt;</code>), and logic (<code>&&</code>, <code>||</code>, <code>!</code>).' }
            ]
        },{
            subheading: 'Operator Overloading',
            content: [
              { type: 'paragraph', value: 'A powerful feature in C++ is <code>operator overloading</code>. This means you can define how standard operators work with your own custom data types (your classes). For example, if you created a \'Vector2D\' class to represent a point in space, you could "overload" the <code>+</code> operator to correctly add two \'Vector2D\' objects together. The <code>&lt;&lt;</code> operator used with <code>std::cout</code> is a great example of an overloaded operator that knows how to handle different data types like integers, strings, and booleans.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: 'Conditional statements allow your program to execute different code depending on whether a condition is true or false. C++ uses the same <code>if</code>, <code>else if</code>, and <code>else</code> structure as C.' }
            ]
        },{
            subheading: 'If, Else If, Else',
            content: [
              { type: 'paragraph', value: 'The program evaluates the condition inside the <code>if</code> parentheses. If it\'s true, the code in the following curly braces <code>{}</code> is executed. If it\'s false, the program skips to the <code>else if</code> or <code>else</code> block.' }
            ]
        },{
            subheading: 'Switch Statement',
            content: [
              { type: 'paragraph', value: 'C++ also has the <code>switch</code> statement. It\'s useful when you have one variable that you want to compare against a list of specific constant values. It can often be a cleaner alternative to a long chain of \'if-else if\' statements.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'A <code>loop</code> is used to repeat a block of code. C++ has the same <code>for</code>, <code>while</code>, and <code>do-while</code> loops that exist in C.' }
            ]
        },{
            subheading: 'Range-Based For Loop',
            content: [
              { type: 'paragraph', value: 'Modern C++ also introduced a significant improvement: the <code>range-based for loop</code>. This loop provides a much cleaner and safer way to iterate over every element in a collection (like a vector, an array, or a string). You don\'t have to manage a counter variable or worry about going past the end of the collection, which helps prevent common bugs. You simply declare a variable that will hold each element in turn.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'A <code>function</code> is a named, reusable block of code. Using functions helps you break down large problems into smaller, manageable pieces.' }
            ]
        },{
            subheading: 'Function Overloading',
            content: [
              { type: 'paragraph', value: 'C++ enhances C\'s functions with several powerful features. One of the most important is <code>function overloading</code>. This allows you to define multiple functions with the same name, as long as they have different parameter lists (either a different number of parameters or different types). The compiler is smart enough to figure out which version to call based on the arguments you provide. This can make your code more intuitive to use.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Arrays and Vectors',
            content: [
              { type: 'paragraph', value: 'While C++ still supports the fixed-size arrays from C, the modern and highly recommended way to handle collections of items is with the <code>std::vector</code>.' }
            ]
        },{
            subheading: 'Vectors',
            content: [
              { type: 'paragraph', value: 'A <code>std::vector</code> is part of the C++ Standard Template Library (STL). It\'s a <code>dynamic array</code>, which means its size can grow and shrink as you add or remove elements. It handles all memory management for you automatically, which is much safer than manual memory management with C-style arrays. Vectors also provide many helpful methods, like <code>.push_back()</code> to add an element to the end and <code>.size()</code> to check how many elements it contains.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Strings',
            content: [
              { type: 'paragraph', value: 'The standard and modern way to work with text in C++ is by using the <code>std::string</code> class, which you get by including the <code>&lt;string&gt;</code> header.' }
            ]
        },{
            subheading: 'String Class',
            content: [
              { type: 'paragraph', value: 'This is a huge improvement over C\'s character arrays. A <code>std::string</code> object automatically manages its own memory, so you don\'t have to worry about buffer overflows. It also provides many useful features. You can easily join strings together with the <code>+</code> operator, find their length with the <code>.length()</code> method, and much more, making string manipulation both safer and more convenient.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Pointers',
            content: [
              { type: 'paragraph', value: 'C++ gives you the same low-level power as C, including <code>pointers</code> (variables that store memory addresses). However, managing memory manually with pointers (<code>new</code> and <code>delete</code>) is a common source of bugs like memory leaks.' }
            ]
        },{
            subheading: 'Smart Pointers',
            content: [
              { type: 'paragraph', value: 'To solve this, modern C++ introduced <code>smart pointers</code>. Smart pointers are objects that act like pointers but automatically manage the memory they point to. When a smart pointer is destroyed (for example, when it goes out of scope), it automatically deletes the object it was managing.' }
            ]
        },{
            subheading: 'Unique Pointer',
            content: [
              { type: 'paragraph', value: 'The most common type is <code>std::unique_ptr</code>, which represents exclusive ownership of a piece of memory. Using smart pointers is the recommended way to handle dynamic memory in modern C++. It makes your code vastly safer.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: '<code>Object-Oriented Programming</code> (OOP) is a core feature of C++. It allows you to model real-world concepts using <code>objects</code>. The blueprint for an object is called a <code>class</code>.' }
            ]
        },{
            subheading: 'Classes',
            content: [
              { type: 'paragraph', value: 'A class bundles together data (called <code>attributes</code> or member variables) and functions that operate on that data (called <code>methods</code> or member functions).' }
            ]
        },{
            subheading: 'Encapsulation',
            content: [
              { type: 'paragraph', value: 'A key principle of OOP is <code>encapsulation</code>. In C++, you can use the <code>public</code> and <code>private</code> keywords to control access. \'public\' members can be accessed from anywhere, while \'private\' members can only be accessed by the class\'s own methods. This helps protect your data from being changed in unexpected ways. The <code>constructor</code> is a special method that is called automatically when you create a new object of the class.' }
            ]
        }],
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
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'C++ uses a stream-based approach for File I/O (Input/Output), which is found in the <code>&lt;fstream&gt;</code> header. This is a more modern, object-oriented way to handle files compared to C.' }
            ]
        },{
            subheading: 'File Streams',
            content: [
              { type: 'paragraph', value: 'You use specific stream objects for reading and writing: <ul><li><code>std::ofstream</code> (output file stream) to write data <em>to</em> a file.</li><li><code>std::ifstream</code> (input file stream) to read data <em>from</em> a file.</li></ul>' }
            ]
        },{
            subheading: 'Stream Operators',
            content: [
              { type: 'paragraph', value: 'These objects work just like <code>std::cout</code> and <code>std::cin</code>. You use the same stream insertion <code>&lt;&lt;</code> and extraction <code>&gt;&gt;</code> operators. This makes the code for writing to the console and writing to a file look very similar and intuitive. It\'s important to <code>close()</code> the file stream when you\'re done.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Standard Template Library',
            content: [
              { type: 'paragraph', value: 'One of the biggest advantages of C++ is its <code>Standard Template Library</code> (STL), which provides a rich set of pre-built, highly efficient data structures and algorithms.' }
            ]
        },{
            subheading: 'Data Structures',
            content: [
              { type: 'paragraph', value: 'Besides <code>std::vector</code> (a dynamic array), some of the most useful data structures in the STL are: <ul><li><code>std::map</code>: A collection of key-value pairs, sorted by key. Excellent for lookups, like a dictionary.</li><li><code>std::set</code>: A collection of unique items, kept in sorted order.</li><li><code>std::list</code>: A doubly-linked list, efficient at inserting or removing elements in the middle of the list.</li><li><code>std::stack</code> and <code>std::queue</code>: Adaptors that provide Last-In, First-Out and First-In, First-Out data structures.</li></ul>Using these standard containers is almost always better than building your own from scratch.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Standard Template Library Algorithms',
            content: [
              { type: 'paragraph', value: 'The C++ Standard Template Library (STL) doesn\'t just provide data structures; it also gives you a powerful library of <code>algorithms</code> to work with them. These are found in the <code>&lt;algorithm&gt;</code> header.' }
            ]
        },{
            subheading: 'Iterators',
            content: [
              { type: 'paragraph', value: 'These algorithms are generic, meaning they can work on different types of data structures (like <code>std::vector</code> or <code>std::list</code>) through a concept called <code>iterators</code>. An iterator is an object that acts like a pointer to an element in a container.' }
            ]
        },{
            subheading: 'STL Functions',
            content: [
              { type: 'paragraph', value: 'Functions like <code>std::sort</code>, <code>std::find</code>, <code>std::count</code>, and <code>std::for_each</code> provide efficient, battle-tested implementations of common tasks. Using the STL algorithms is faster, safer, and leads to more readable code than writing these loops by hand.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Modern C++ (since C++11) includes built-in support for <code>concurrency</code> in its standard library, which you access via the <code>&lt;thread&gt;</code> header. This provides a standard, cross-platform way to work with threads, which is a major advantage.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'A <code>thread</code> is a separate flow of execution that can run concurrently with your main program. You can create a new thread by creating a <code>std::thread</code> object and giving it a function to run. The main program can continue to do its own work while the new thread runs in the background.' }
            ]
        },{
            subheading: 'Joining Threads',
            content: [
              { type: 'paragraph', value: 'To wait for a thread to finish its work before continuing, you call its <code>.join()</code> method. This is important to ensure your main program doesn\'t exit before your threads have completed their tasks.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'The C++ standard library does not include high-level networking features like HTTP clients. To perform network programming, developers rely on powerful third-party libraries that are built on top of the low-level socket APIs provided by the operating system.' }
            ]
        },{
            subheading: 'Boost.Asio',
            content: [
              { type: 'paragraph', value: 'A very popular and powerful library for this is <code>Boost.Asio</code>. It provides a comprehensive framework for both synchronous and asynchronous network programming and has heavily influenced the official C++ networking proposal.' }
            ]
        },{
            subheading: 'cpp-httplib',
            content: [
              { type: 'paragraph', value: 'For simpler tasks, especially just making HTTP requests, libraries like <code>cpp-httplib</code> are very popular. They are often header-only, meaning you can just drop a single file into your project to get started, which makes them very easy to use.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Templates',
            content: [
              { type: 'paragraph', value: '<code>Templates</code> are one of the most powerful features of C++. They are the foundation of generic programming in the language. Templates allow you to write functions and classes that can work with any data type, without having to rewrite the code for each type.' }
            ]
        },{
            subheading: 'Generic Programming',
            content: [
              { type: 'paragraph', value: 'You define a template using the <code>template &lt;typename T&gt;</code> syntax, where <code>T</code> is a placeholder for any type. When you call a template function with an <code>int</code>, the compiler generates a version of that function specifically for <code>int</code>. If you call it with a <code>std::string</code>, it generates another version for strings. This gives you the best of both worlds: the flexibility of generic code and the type safety and performance of specific code. The entire Standard Template Library (STL) is built on this concept.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Hello, World!',
            content: [
              { type: 'paragraph', value: 'Ruby is famous for its clean and readable syntax, and its "Hello, World!" is a perfect example. You simply use the <code>puts</code> method.' }
            ]
        },{
            subheading: '`puts` Method',
            content: [
              { type: 'paragraph', value: '<code>puts</code> is short for "put string". It\'s a built-in method in Ruby that prints whatever you give it to the console. A nice feature is that <code>puts</code> automatically adds a new line at the end, so your next piece of output will start on a fresh line. This makes it very convenient for displaying information.' }
            ]
        }],
        example: `# In Ruby, comments start with a '#'
puts "Hello, World!"`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: [{
            subheading: 'Variables',
            content: [
              { type: 'paragraph', value: 'In Ruby, <code>everything is an object</code>, even numbers and text. A <code>variable</code> is simply a name that refers to one of these objects. You create a variable by choosing a name and using the equals sign (<code>=</code>) to assign it to an object. By convention, variable names in Ruby use \'snake_case\' (all lowercase, with words separated by underscores).' }
            ]
        },{
            subheading: 'Dynamic Typing',
            content: [
              { type: 'paragraph', value: 'Like Python, Ruby is <code>dynamically typed</code>, so you don\'t have to declare a variable\'s type. Ruby understands the type of the object automatically.' }
            ]
        },{
            subheading: 'Common Types',
            content: [
              { type: 'paragraph', value: 'Common types (which are actually classes in Ruby) are: <ul><li><code>String</code>: For text, like "Jane".</li><li><code>Integer</code>: For whole numbers.</li><li><code>Float</code>: For decimal numbers.</li><li><code>true</code> and <code>false</code>: Special objects representing boolean values.</li></ul>' }
            ]
        }],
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
        explanation: [{
            subheading: 'Operators as Methods',
            content: [
              { type: 'paragraph', value: 'A unique aspect of Ruby is that most <code>operators are actually methods in disguise</code>. When you write <code>5 + 3</code>, you are really calling the <code>+</code> method on the Integer object \'5\' and passing \'3\' as the argument. This means classes can define their own behavior for these operators.' }
            ]
        },{
            subheading: 'Standard Operators',
            content: [
              { type: 'paragraph', value: 'Ruby supports the standard operators you\'d expect: <ul><li><strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>**</code> (exponent), and <code>%</code> (modulus).</li><li><strong>Comparison:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, returning <code>true</code> or <code>false</code>.</li><li><strong>Logical:</strong> <code>&&</code> (and), <code>||</code> (or), and <code>!</code> (not) for combining boolean expressions.</li></ul>' }
            ]
        }],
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
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: 'Conditional statements let your program make decisions. In Ruby, the main structure is <code>if</code>, <code>elsif</code>, and <code>else</code>, which must be closed with an <code>end</code> keyword.' }
            ]
        },{
            subheading: 'Modifier `if`',
            content: [
              { type: 'paragraph', value: 'Ruby also provides some elegant shortcuts for simple conditions. You can write a statement on a single line using a <code>modifier \'if\'</code>. For example: <code>puts "Welcome!" if user.is_admin?</code>.' }
            ]
        },{
            subheading: '`unless` Keyword',
            content: [
              { type: 'paragraph', value: 'Another useful and readable conditional is <code>unless</code>, which is the opposite of \'if\'. The code block for \'unless\' runs only if the condition is <code>false</code>. This can make your code read more like natural English.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Iterators',
            content: [
              { type: 'paragraph', value: 'While Ruby has traditional loops like \'while\', the more common and idiomatic way to repeat code is by using <code>iterators</code>. Iterators are methods that you call on objects (like an Array or a Range of numbers) to perform an action for each item.' }
            ]
        },{
            subheading: 'Blocks',
            content: [
              { type: 'paragraph', value: 'You pass a <code>block</code> of code to these iterator methods. A block is a chunk of code enclosed in either <code>do...end</code> or curly braces <code>{}</code> that you can pass to a method.' }
            ]
        },{
            subheading: 'Common Iterators',
            content: [
              { type: 'paragraph', value: 'Common iterators include: <ul><li><code>.times</code>: Runs a block a specific number of times.</li><li><code>.each</code>: Runs a block for every element in a collection, like an array.</li></ul>This approach is often preferred because it\'s more expressive and less prone to errors than managing a loop counter manually.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Methods',
            content: [
              { type: 'paragraph', value: 'In Ruby, functions are usually called <code>methods</code>. You define a method with the <code>def</code> keyword, followed by the method name and its parameters. The method definition is closed with the <code>end</code> keyword.' }
            ]
        },{
            subheading: 'Implicit Return',
            content: [
              { type: 'paragraph', value: 'A key feature of Ruby is <code>implicit return</code>. This means the result of the very last line of code evaluated in a method is automatically returned. You can use the \'return\' keyword to return early, but it\'s often not necessary for the final value.' }
            ]
        },{
            subheading: 'Optional Parentheses',
            content: [
              { type: 'paragraph', value: 'Another common convention is that parentheses are often optional when calling a method, which can lead to very clean, readable code.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Arrays',
            content: [
              { type: 'paragraph', value: 'An <code>Array</code> in Ruby is an ordered collection of objects. They are very flexible: they can hold objects of different types (numbers, strings, etc.) and they are <code>dynamic</code>, meaning you can add and remove items, and the array will grow or shrink automatically. Arrays are created using square brackets <code>[]</code>.' }
            ]
        },{
            subheading: 'Indexing and Methods',
            content: [
              { type: 'paragraph', value: 'Items in an array are accessed by their <code>index</code>, which starts at 0. Ruby\'s Array class is incredibly rich with helpful methods. You can add an item to the end with <code>&lt;&lt;</code> (the shovel operator) or <code>.push()</code>, remove the last item with <code>.pop()</code>, sort the array with <code>.sort()</code>, and much more.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Strings',
            content: [
              { type: 'paragraph', value: '<code>Strings</code> are objects that represent a sequence of characters. A key feature in Ruby is that strings are <code>mutable</code>, meaning you can modify them after they\'ve been created.' }
            ]
        },{
            subheading: 'Quotes and Interpolation',
            content: [
              { type: 'paragraph', value: 'You can create strings with single quotes (<code>\'\'</code>) or double quotes (<code>""</code>). Double quotes are more powerful because they allow for <code>string interpolation</code> (embedding expressions with <code>#{}</code>) and they interpret escape sequences like <code>\\n</code> for a new line.' }
            ]
        },{
            subheading: 'String Methods',
            content: [
              { type: 'paragraph', value: 'Ruby\'s \'String\' class provides a vast number of useful methods for manipulation, such as <code>.upcase</code>, <code>.reverse</code>, and <code>.include?</code>.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Object References',
            content: [
              { type: 'paragraph', value: 'Ruby handles memory management for you, so it does not have pointers in the way C does. Instead, every variable is a <code>reference</code> to an object.' }
            ]
        },{
            subheading: 'References',
            content: [
              { type: 'paragraph', value: 'This means when you write <code>a = "hello"</code>, the variable \'a\' doesn\'t contain the string itself, but rather a reference (or pointer) to a String object in memory. If you then assign <code>b = a</code>, both \'a\' and \'b\' now refer to the <em>exact same</em> String object.' }
            ]
        },{
            subheading: 'Mutable Objects',
            content: [
              { type: 'paragraph', value: 'Since many objects in Ruby (like Strings and Arrays) are <code>mutable</code>, modifying the object through one variable will be reflected in the other. You can see the unique ID of an object with the <code>.object_id</code> method to confirm if two variables are pointing to the same object.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Object-Oriented Programming',
            content: [
              { type: 'paragraph', value: 'Ruby is a purely <code>object-oriented</code> language. Every value is an object, and objects are created from a blueprint called a <code>class</code>. A class defines the data and behaviors of its objects.' }
            ]
        },{
            subheading: 'Classes',
            content: [
              { type: 'paragraph', value: '<strong>Attributes:</strong> The data of an object is stored in <code>instance variables</code>, which always start with an <code>@</code> sign (e.g., <code>@name</code>).<br><strong>Behaviors:</strong> The behaviors are defined as <code>methods</code> inside the class.<br><strong>Constructor:</strong> The <code>initialize</code> method is a special method that acts as the constructor. It\'s called automatically when you create a new object with the <code>.new</code> method.' }
            ]
        },{
            subheading: '`attr_accessor`',
            content: [
              { type: 'paragraph', value: 'Ruby provides helpful shortcuts like <code>attr_accessor</code> to automatically create methods for reading and writing instance variables, which keeps your class definitions clean.' }
            ]
        }],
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
        explanation: [{
            subheading: 'File I/O',
            content: [
              { type: 'paragraph', value: 'Ruby provides a simple and safe way to work with files using the <code>File</code> class. The best practice is to use the <code>block form</code> of <code>File.open</code>.' }
            ]
        },{
            subheading: 'Block Form',
            content: [
              { type: 'paragraph', value: 'When you pass a block of code (using <code>do...end</code> or <code>{}</code>) to <code>File.open</code>, Ruby guarantees that the file will be <strong>automatically closed</strong> for you when the block is finished. This is very safe and prevents common errors.' }
            ]
        },{
            subheading: 'File Modes',
            content: [
              { type: 'paragraph', value: 'You provide <code>File.open</code> with a filename and a mode: <ul><li><code>\'r\'</code> to read from the file.</li><li><code>\'w\'</code> to write to the file (this will overwrite the existing file).</li><li><code>\'a\'</code> to append to the end of the file.</li></ul>' }
            ]
        }],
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
        explanation: [{
            subheading: 'Hashes',
            content: [
              { type: 'paragraph', value: 'Besides Arrays, the most important data structure in Ruby is the <code>Hash</code>. A Hash is a collection of <code>key-value pairs</code>, much like a dictionary in the real world. You use a unique key to look up its associated value.' }
            ]
        },{
            subheading: 'Symbols as Keys',
            content: [
              { type: 'paragraph', value: 'Hashes are created with curly braces <code>{}</code>. In modern Ruby, it\'s common to use <code>Symbols</code> as keys (e.g., <code>:name</code>). A Symbol is a lightweight, immutable identifier that is very efficient for use as a hash key. You access a value by providing its key in square brackets. Hashes are extremely versatile and are used everywhere in Ruby.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Enumerable Module',
            content: [
              { type: 'paragraph', value: 'Ruby has a powerful module called <code>Enumerable</code> that is included in collection classes like Array and Hash. This module provides dozens of built-in methods for iteration, searching, sorting, and transforming data.' }
            ]
        },{
            subheading: 'Enumerable Methods',
            content: [
              { type: 'paragraph', value: 'The "Ruby way" to solve many algorithmic problems is to leverage these Enumerable methods rather than writing manual loops. For example, instead of writing a \'for\' loop to find an item, you can just use the <code>.find</code> method and give it a block of code that defines what you\'re looking for. This leads to code that is more declarative (you say <em>what</em> you want, not <em>how</em> to get it), more concise, and easier to read.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: '<code>Concurrency</code> is about having different parts of your program make progress at the same time. Ruby provides a <code>Thread</code> class for this purpose. A <code>thread</code> is a separate path of execution that can run a block of code concurrently with the rest of your program.' }
            ]
        },{
            subheading: 'Threads',
            content: [
              { type: 'paragraph', value: 'This is very useful for tasks that involve waiting, like making a request over the internet. While one thread is waiting for the network response, another thread can continue doing other work.' }
            ]
        },{
            subheading: 'Global VM Lock',
            content: [
              { type: 'paragraph', value: 'Like Python, standard Ruby has a Global VM Lock (GVL), which means only one thread can be executing Ruby code at any single moment. This makes threading ideal for I/O-bound tasks (where the program spends time waiting), but not for CPU-bound tasks (heavy calculations) that you want to run in parallel on a multi-core processor.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Net::HTTP',
            content: [
              { type: 'paragraph', value: 'Ruby\'s standard library comes with built-in tools for networking. The primary library for making HTTP requests (the language of the web) is <code>Net::HTTP</code>.' }
            ]
        },{
            subheading: 'HTTP Requests',
            content: [
              { type: 'paragraph', value: '<code>Net::HTTP</code> allows you to create client requests to communicate with web servers. You can use it to fetch web pages, interact with APIs, and more. While it\'s very powerful and always available, its API can be a bit detailed for simple requests. Because of this, many Ruby developers use third-party libraries (gems) like \'HTTParty\' or \'Faraday\' that provide a simpler interface for common networking tasks.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Blocks',
            content: [
              { type: 'paragraph', value: 'One of Ruby\'s most powerful and distinctive features is its use of <code>blocks</code>. A block is a piece of code that can be passed to a method. The method can then "yield" control to the block, executing it at a specific point. This is the mechanism that powers all of Ruby\'s iterators like <code>.each</code> and <code>.times</code>.' }
            ]
        },{
            subheading: 'Procs and Lambdas',
            content: [
              { type: 'paragraph', value: 'Blocks are not objects themselves, but they can be converted into objects called <code>Procs</code> or <code>lambdas</code>. These are a type of <code>closure</code>, which means they are functions that can be stored in variables and passed around, all while remembering the environment in which they were created. This enables a powerful functional programming style and is a key part of what makes Ruby so flexible.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Hello, World!',
            content: [
              { type: 'paragraph', value: 'Rust is a systems programming language focused on safety and performance. Its "Hello, World!" program introduces a few core ideas. Every executable Rust program must have a <code>main</code> function (<code>fn main()</code>), which is the first code that runs.' }
            ]
        },{
            subheading: '`println!` Macro',
            content: [
              { type: 'paragraph', value: 'To print text, Rust uses a <code>macro</code> called <code>println!</code>. Macros in Rust are different from functions and are identified by the exclamation mark <code>!</code>. They are a way for code to write other code, which allows them to do more than regular functions. Here, <code>println!</code> takes a string literal ("Hello, world!") and prints it to the console, followed by a new line.' }
            ]
        }],
        example: `fn main() {
    println!("Hello, world!");
}`
    },
    'variables-data-types': {
        title: 'Variables & Data Types',
        explanation: [{
            subheading: 'Statically-Typed',
            content: [
              { type: 'paragraph', value: 'Rust is a <code>statically-typed</code> language, which means it must know the type of every variable when the code is compiled. This helps catch errors early.' }
            ]
        },{
            subheading: 'Immutable by Default',
            content: [
              { type: 'paragraph', value: 'You declare variables with the <code>let</code> keyword. A key feature of Rust is that variables are <code>immutable by default</code>. This means once you assign a value to a variable, you cannot change it. This is a safety feature that helps prevent bugs. If you need a variable that you can change, you must explicitly declare it as mutable using <code>let mut</code>.' }
            ]
        },{
            subheading: 'Data Types',
            content: [
              { type: 'paragraph', value: 'Rust has standard data types like <code>i32</code> (a 32-bit signed integer), <code>f64</code> (a 64-bit float), <code>bool</code> (for <code>true</code> or <code>false</code>), and <code>char</code> for single characters.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Standard Operators',
            content: [
              { type: 'paragraph', value: 'Rust includes the standard set of operators you\'d find in most programming languages: <ul><li><strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, and <code>%</code> (modulus for remainder).</li><li><strong>Comparison:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. These evaluate to a boolean (<code>true</code> or <code>false</code>).</li><li><strong>Logical:</strong> <code>&&</code> (and), <code>||</code> (or), and <code>!</code> (not). These work with boolean values to create more complex conditions.</li></ul>' }
            ]
        },{
            subheading: 'Operator Overloading',
            content: [
              { type: 'paragraph', value: 'Unlike some languages, Rust is more restrictive about operator overloading. You can\'t freely define any operator for your types. Instead, you can implement specific <code>traits</code> (like interfaces) from the standard library, such as <code>std::ops::Add</code>, to enable operators like <code>+</code> for your custom structs. This makes the process more explicit and safe.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Conditional Statements',
            content: [
              { type: 'paragraph', value: 'Rust uses <code>if</code>, <code>else if</code>, and <code>else</code> for conditional logic. The condition you check <strong>must</strong> be a <code>bool</code> (true or false). Rust will not automatically convert other types (like the number 0) to false.' }
            ]
        },{
            subheading: '`if` as an Expression',
            content: [
              { type: 'paragraph', value: 'A powerful feature in Rust is that <code>if</code> is an <code>expression</code>, not just a statement. This means it can produce a value. You can use an \'if-else\' block on the right side of a \'let\' statement to assign a value to a variable. This allows for very concise and readable code. Both blocks of the \'if-else\' expression must return a value of the same type.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Loops',
            content: [
              { type: 'paragraph', value: 'Rust provides three ways to repeat code: <code>loop</code>, <code>while</code>, and <code>for</code>.' }
            ]
        },{
            subheading: 'Loop Types',
            content: [
              { type: 'paragraph', value: '<ul><li><code>loop</code>: This creates an infinite loop that will run forever until you explicitly tell it to stop, usually with the <code>break</code> keyword.</li><li><code>while</code>: This loop will continue as long as its condition remains <code>true</code>.</li><li><code>for</code>: This is the most common and powerful loop in Rust. It is used to iterate over a collection of items, like an array, a vector, or a range of numbers (<code>1..4</code>). It\'s safer than traditional C-style \'for\' loops because it\'s impossible to accidentally go past the end of the collection.</li></ul>' }
            ]
        }],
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
        explanation: [{
            subheading: 'Functions',
            content: [
              { type: 'paragraph', value: 'You define functions in Rust with the <code>fn</code> keyword. By convention, function and variable names use \'snake_case\'.' }
            ]
        },{
            subheading: 'Type Annotations',
            content: [
              { type: 'paragraph', value: 'Rust is strongly typed, so you <strong>must</strong> declare the data type of every function parameter.' }
            ]
        },{
            subheading: 'Return Values',
            content: [
              { type: 'paragraph', value: 'If your function returns a value, you must declare its type after an arrow <code>-&gt;</code>. In Rust, the last line of a function is an <code>expression</code>, and its value will be automatically returned without needing the \'return\' keyword or a semicolon. You can use \'return\' to return a value early, but for the final expression, it\'s idiomatic to omit it.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Arrays and Vectors',
            content: [
              { type: 'paragraph', value: 'Rust has two main types for storing a sequence of items: arrays and vectors.' }
            ]
        },{
            subheading: 'Arrays',
            content: [
              { type: 'paragraph', value: 'An <code>array</code> is a simple, fixed-size collection where all elements must have the same type. The length of an array is part of its type and cannot be changed. Arrays are useful when you know exactly how many elements you will have.' }
            ]
        },{
            subheading: 'Vectors',
            content: [
              { type: 'paragraph', value: 'A <code>vector</code> (<code>Vec&lt;T&gt;</code>) is a more flexible, growable collection provided by the standard library. It stores its data on the heap, which allows it to change size at runtime. You can add elements with <code>.push()</code> and remove them with <code>.pop()</code>. Because of their flexibility, vectors are used more often than arrays.' }
            ]
        }],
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
        explanation: [{
            subheading: 'String Types',
            content: [
              { type: 'paragraph', value: 'Rust\'s handling of strings is a key part of its focus on safety and memory management. There are two main string types: <ul><li><code>&str</code> (string slice): This is a "view" into some string data. It\'s a reference to a sequence of characters stored somewhere else, often in your program\'s binary code. String literals (like <code>"hello"</code>) are of this type. They are lightweight but immutable (you can\'t change them).</li><li><code>String</code>: This is an owned, growable string type provided by the standard library. It manages its own memory on the heap, so you can modify it, add to it, and grow it as needed.</li></ul>' }
            ]
        },{
            subheading: 'Ownership',
            content: [
              { type: 'paragraph', value: 'This distinction is crucial for Rust\'s ownership system. You\'ll often see functions that take <code>&str</code> because it\'s more flexible, as you can easily create a slice from a <code>String</code>.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Ownership System',
            content: [
              { type: 'paragraph', value: 'Rust\'s most revolutionary feature is its <code>ownership system</code>, which guarantees memory safety without a garbage collector. The compiler enforces a set of rules: <ul><li>Every value has a variable that is its <code>owner</code>.</li><li>There can only be <strong>one owner</strong> at a time.</li><li>When the owner goes out of scope, the value is <code>dropped</code> (its memory is freed).</li></ul>' }
            ]
        },{
            subheading: 'Move vs Copy',
            content: [
              { type: 'paragraph', value: 'When you pass a complex type like a <code>String</code> to a function, its ownership is <code>moved</code>. The original variable can no longer be used. For simple types like integers, the value is <code>copied</code>.' }
            ]
        },{
            subheading: 'Borrowing',
            content: [
              { type: 'paragraph', value: 'Instead of giving away ownership, you can lend it out by creating a <code>reference</code> (<code>&</code>). This is called <code>borrowing</code>. The compiler\'s "borrow checker" ensures that references never outlive the data they point to, which eliminates entire classes of bugs.' }
            ]
        }],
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
} // Here, some_string goes out of scope and its memory is freed.

fn makes_copy(some_integer: i32) {
    println!("{}", some_integer);
} // Here, some_integer goes out of scope.`
    },
    'object-oriented-programming': {
        title: 'Object-Oriented Programming (Structs and Impl)',
        explanation: [{
            subheading: 'Structs and Impl',
            content: [
              { type: 'paragraph', value: 'Rust is not a typical object-oriented language, but it has features that provide similar benefits, like encapsulation and polymorphism, in a safe way.' }
            ]
        },{
            subheading: 'Structs',
            content: [
              { type: 'paragraph', value: 'Instead of classes, you group data together using a <code>struct</code>. To define behavior for a struct, you create an <code>implementation block</code> (<code>impl</code>). All the functions within an \'impl\' block are associated with the struct and are called its <code>methods</code>.' }
            ]
        },{
            subheading: '`self` Keyword',
            content: [
              { type: 'paragraph', value: 'The first parameter of a method is always a version of <code>self</code>, which represents the instance of the struct the method is being called on. <code>&self</code> means the method borrows the instance immutably (it can read the data but not change it), while <code>&mut self</code> would mean it borrows it mutably (it can change the data).' }
            ]
        }],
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
        explanation: [{
            subheading: '`Result` Enum',
            content: [
              { type: 'paragraph', value: 'Rust handles operations that might fail, like File I/O, using a special \'enum\' called <code>Result&lt;T, E&gt;</code>. A \'Result\' can be one of two things: <code>Ok(T)</code>, containing the successful value (like the file), or <code>Err(E)</code>, containing an error.' }
            ]
        },{
            subheading: 'Error Handling',
            content: [
              { type: 'paragraph', value: 'This system forces you to handle potential errors, leading to more robust programs. You can\'t just ignore the possibility that a file might not exist. A common way to handle \'Result\' is with the <code>?</code> operator. If the result is \'Ok\', it unwraps the value and continues. If it\'s \'Err\', it immediately returns the error from the current function. This makes error handling clean and explicit.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Structs and Enums',
            content: [
              { type: 'paragraph', value: 'Rust has two incredibly powerful tools for creating custom data types: <code>structs</code> and <code>enums</code>.' }
            ]
        },{
            subheading: 'Structs',
            content: [
              { type: 'paragraph', value: 'A <code>struct</code> lets you group related data together. It\'s a "product type," meaning an instance of the struct has <em>all</em> of its fields (e.g., a \'User\' has a name <em>and</em> an ID).' }
            ]
        },{
            subheading: 'Enums',
            content: [
              { type: 'paragraph', value: 'An <code>enum</code> (enumeration) is a "sum type," meaning a value can be <em>one of</em> several possible variants. Rust\'s enums are extremely powerful because each variant can have different data associated with it. This allows you to create very expressive types that represent a set of distinct states. The <code>match</code> control flow construct is often used with enums to execute different code for each variant in a way that the compiler guarantees is exhaustive.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Iterator Trait',
            content: [
              { type: 'paragraph', value: 'Rust\'s approach to algorithms is built on the <code>Iterator</code> trait. An iterator is any type that can produce a sequence of items. Collections like vectors can be converted into iterators.' }
            ]
        },{
            subheading: 'Lazy Iterators',
            content: [
              { type: 'paragraph', value: 'Iterators in Rust are <code>lazy</code>, which means they don\'t do any work until you call a "consuming" method on them, like <code>.collect()</code> or <code>.sum()</code>.' }
            ]
        },{
            subheading: 'Adaptors',
            content: [
              { type: 'paragraph', value: 'The power of iterators comes from <code>adaptors</code>: methods like <code>.map()</code>, <code>.filter()</code>, and <code>.fold()</code> that you can chain together to build up complex data processing pipelines. This approach is highly efficient because it often avoids creating intermediate collections, and it results in code that is declarative and easy to read.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Concurrency',
            content: [
              { type: 'paragraph', value: 'Rust\'s ownership system makes concurrent programming significantly safer than in many other languages, by preventing data races at compile time. A <code>data race</code> occurs when multiple threads access the same memory location concurrently, and at least one of them is a write, leading to unpredictable behavior.' }
            ]
        },{
            subheading: 'Threads and Channels',
            content: [
              { type: 'paragraph', value: 'You can spawn new threads with <code>std::thread::spawn</code>. To communicate between threads, Rust encourages a message-passing style using <code>channels</code>. A channel is a one-way communication pipe with a transmitter (\'tx\') and a receiver (\'rx\'). One thread sends data, and another receives it. The ownership system ensures that once you send a value down a channel, you can\'t accidentally use it again in the sending thread, which prevents many common concurrency bugs.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Networking',
            content: [
              { type: 'paragraph', value: 'Rust\'s standard library provides low-level networking types like <code>TcpStream</code>, but for high-level protocols like HTTP, the community uses external libraries called <code>crates</code>.' }
            ]
        },{
            subheading: 'Crates',
            content: [
              { type: 'paragraph', value: 'The Rust ecosystem for networking is mature and powerful. <code>tokio</code> is the industry-standard asynchronous runtime that powers most networking applications. On top of this, you\'ll find popular crates like: <ul><li><code>reqwest</code>: A very convenient and easy-to-use HTTP client.</li><li><code>hyper</code>: A low-level, fast, and correct HTTP implementation, often used as a foundation for other libraries.</li><li><code>axum</code>, <code>actix-web</code>: Modern, high-performance web frameworks for building servers and APIs.</li></ul>You manage these dependencies in your project\'s <code>Cargo.toml</code> file.' }
            ]
        }],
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
        explanation: [{
            subheading: 'Lifetimes',
            content: [
              { type: 'paragraph', value: '<code>Lifetimes</code> are a unique and advanced feature of Rust, and they are the final piece of the ownership system that guarantees memory safety. A lifetime annotation is a way of telling the compiler the scope for which a reference is valid.' }
            ]
        },{
            subheading: 'Lifetime Elision',
            content: [
              { type: 'paragraph', value: 'In most cases, the compiler is smart enough to figure out lifetimes for you through a process called "lifetime elision." However, in some complex situations, like a function that takes multiple references and returns one, you need to help the compiler by adding explicit lifetime annotations (like <code>&\'a></code>).' }
            ]
        },{
            subheading: 'Borrow Checker',
            content: [
              { type: 'paragraph', value: 'These annotations don\'t change how long any of the references live. Instead, they describe the relationships between the lifetimes of multiple references, allowing the borrow checker to verify that the code is safe and will never have a dangling reference.' }
            ]
        }],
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
