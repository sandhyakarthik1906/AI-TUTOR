import { useState } from "react";
import "./LearnCoding.css";

function LearnCoding() {
  const [selectedLanguage, setSelectedLanguage] = useState("C");
const [selectedLesson, setSelectedLesson] = useState(null);

const [completedLessons, setCompletedLessons] = useState(() => {
  const savedLessons = localStorage.getItem("completedLessons");
  return savedLessons ? JSON.parse(savedLessons) : [];
});

  const lessons = {
   C: [
  {
    title: "Introduction to C Programming",
    explanation:
      "C is a general-purpose procedural programming language developed by Dennis Ritchie in 1972. It is used in operating systems, embedded systems and application development.",
      syntax: `#include <stdio.h>

int main() {
    // Statements
    return 0;
}`,
    code: `#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`,
output: `Hello, World!`,
    practice: "Write a C program to print your name."
  },
  {
    title: "Structure of C, Variables & Data Types",
    explanation:
      "A C program contains header files, the main function and executable statements. Variables store data, while data types define the kind of values they can hold.",
      syntax: `data_type variable_name = value;

Example:
int age = 20;
float marks = 85.5;
char grade = 'A';`,
    code: `#include <stdio.h>


int main() {
    int age = 20;
    float marks = 85.5;
    char grade = 'A';

    printf("%d\\n", age);
    printf("%.1f\\n", marks);
    printf("%c", grade);

    return 0;
}`,
output: `20
85.5
A`,
    practice: "Create variables to store your name, age and marks."
  },
  {
    title: "Operators and Input/Output Functions",
    explanation:
      "Operators perform mathematical and logical operations. scanf() accepts input from users and printf() displays output.",
      syntax: `scanf("%d", &variable);
printf("%d", variable);

Example:
sum = a + b;`,
    code: `#include <stdio.h>

int main() {
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Sum = %d", a + b);
    return 0;
}`,
output: `Enter two numbers: 10 20
Sum = 30`,
    practice: "Write a program to calculate the sum and product of two numbers."
  },
  {
    title: "Conditional Statements",
    explanation:
      "Conditional statements help programs make decisions. C supports if, if-else, else-if and switch statements.",
      syntax: `if (condition) {
    // statements
} else {
    // statements
}`,
    code: `#include <stdio.h>

int main() {
    int number = 10;

    if (number > 0) {
        printf("Positive Number");
    } else {
        printf("Negative Number");
    }

    return 0;
}`,
    output: `Positive Number`,
    practice: "Write a program to check whether a number is positive, negative or zero."
  },
  {
    title: "Looping Statements",
    explanation:
      "Loops execute a block of code repeatedly. C supports for, while and do-while loops.",
    syntax: `for (initialization; condition; increment) {
    // statements
}

while (condition) {
    // statements
}

do {
    // statements
} while (condition);`,
    code: `#include <stdio.h>

int main() {
    int i;

    for (i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }

    return 0;
}`,
output: `1
2
3
4
5`,
    practice: "Write a program to print numbers from 1 to 100."
  },
  {
    title: "Arrays and Strings",
    explanation:
      "Arrays store multiple values of the same data type. Strings are character sequences used to store text.",
      syntax: `data_type array_name[size];

Example:
int numbers[5] = {10, 20, 30, 40, 50};

String:
char name[20] = "Hello";`,
    code: `#include <stdio.h>

int main() {
    int numbers[5] = {10, 20, 30, 40, 50};

    for (int i = 0; i < 5; i++) {
        printf("%d\\n", numbers[i]);
    }

    return 0;
}`,
output: `10
20
30
40
50`,
    practice: "Create an array of five numbers and calculate their sum."
  },
  {
    title: "Functions and Recursion",
    explanation:
      "Functions are reusable blocks of code that perform specific tasks. Recursion occurs when a function calls itself.",
      syntax: `return_type function_name(parameters) {
    // statements
    return value;
}

// Function call:
function_name(arguments);`,
    code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("Sum = %d", add(10, 20));
    return 0;
}`,
    output: `Sum = 30`,
    practice: "Create a function to calculate the square of a number."
  },
  {
    title: "Pointers",
    explanation:
      "Pointers are variables that store the memory address of another variable. They are useful for memory management and efficient programming.",
      syntax: `data_type *pointer_name;
pointer_name = &variable;

// Access the value:
*pointer_name;`,
    code: `#include <stdio.h>

int main() {
    int number = 25;
    int *ptr = &number;

    printf("Value = %d\\n", number);
    printf("Address = %p\\n", (void*)ptr);
    printf("Pointer value = %d", *ptr);

    return 0;
}`,
output: `Value = 25
Address = (memory address)
Pointer value = 25`,
    practice: "Write a program using a pointer to access the value of an integer variable."
  },
  {
    title: "Structures and Unions",
    explanation:
      "Structures and unions are user-defined data types. Structures allow members to have separate storage, while union members share the same storage.",
      syntax: `struct structure_name {
    data_type member1;
    data_type member2;
};

union union_name {
    data_type member1;
    data_type member2;
};`,
    code: `#include <stdio.h>

struct Student {
    int id;
    char grade;
};

int main() {
    struct Student s1 = {101, 'A'};

    printf("ID = %d\\n", s1.id);
    printf("Grade = %c", s1.grade);

    return 0;
}`,
output: `ID = 101
Grade = A`,
    practice: "Create a structure to store a student's name, roll number and marks."
  },
  {
    title: "File Handling and Dynamic Memory Allocation",
    explanation:
      "File handling allows programs to create, read and write files. Dynamic memory allocation allows memory to be allocated during program execution using malloc(), calloc(), realloc() and free().",
 syntax: `FILE *fp;
fp = fopen("file.txt", "w");
fclose(fp);

// Dynamic memory allocation
int *ptr;
ptr = (int*)malloc(sizeof(int));
free(ptr);`,
    code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr;

    ptr = (int*)malloc(sizeof(int));

    if (ptr == NULL) {
        return 1;
    }

    *ptr = 100;
    printf("Value = %d", *ptr);

    free(ptr);
    return 0;
}`,
output: `Value = 100`,

    practice: "Write a program to allocate memory dynamically for an integer and display its value."
  }
],

Java: [
  {
    title: "Introduction to Java",
    explanation: "Java is an object-oriented programming language used to develop desktop, web and mobile applications.",
    syntax: `System.out.println("Hello World");`,
    code: `class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World");\n  }\n}`,
    output: "Hello World",
    practice: "Write a Java program to print your name."
  },
  {
    title: "Variables and Data Types",
    explanation: "Variables store data. Java supports int, float, double, char, boolean and String.",
    syntax: `int age = 20;`,
    code: `class Main {\n  public static void main(String[] args) {\n    int age = 20;\n    String name = "Jack";\n    System.out.println(name);\n    System.out.println(age);\n  }\n}`,
    output: "Jack\n20",
    practice: "Declare variables to store your name, age and marks."
  },
  {
    title: "Operators",
    explanation: "Operators perform arithmetic, comparison and logical operations.",
    syntax: `int result = a + b;`,
    code: `class Main {\n  public static void main(String[] args) {\n    int a = 10, b = 5;\n    System.out.println(a + b);\n    System.out.println(a * b);\n  }\n}`,
    output: "15\n50",
    practice: "Write a program to perform basic arithmetic operations."
  },
  {
    title: "Conditional Statements",
    explanation: "Conditional statements execute code based on conditions using if, else and switch.",
    syntax: `if (condition) { }`,
    code: `class Main {\n  public static void main(String[] args) {\n    int age = 18;\n    if (age >= 18) {\n      System.out.println("Eligible");\n    } else {\n      System.out.println("Not Eligible");\n    }\n  }\n}`,
    output: "Eligible",
    practice: "Write a program to check whether a number is even or odd."
  },
  {
    title: "Loops",
    explanation: "Loops execute a block of code repeatedly. Java supports for, while and do-while loops.",
    syntax: `for (int i = 1; i <= 5; i++) { }`,
    code: `class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 5; i++) {\n      System.out.println(i);\n    }\n  }\n}`,
    output: "1\n2\n3\n4\n5",
    practice: "Write a program to print numbers from 1 to 10."
  },
  {
    title: "Arrays",
    explanation: "Arrays store multiple values of the same data type in a single variable.",
    syntax: `int[] numbers = {10, 20, 30};`,
    code: `class Main {\n  public static void main(String[] args) {\n    int[] numbers = {10, 20, 30};\n    System.out.println(numbers[0]);\n  }\n}`,
    output: "10",
    practice: "Create an array of five numbers and print all elements."
  },
  {
    title: "Methods",
    explanation: "Methods are reusable blocks of code that perform specific tasks.",
    syntax: `static void greet() { }`,
    code: `class Main {\n  static void greet() {\n    System.out.println("Welcome to Java");\n  }\n  public static void main(String[] args) {\n    greet();\n  }\n}`,
    output: "Welcome to Java",
    practice: "Create a method that adds two numbers."
  },
  {
    title: "Classes and Objects",
    explanation: "A class is a blueprint, while an object is an instance of that class.",
    syntax: `class Student { }`,
    code: `class Student {\n  void display() {\n    System.out.println("Hello Student");\n  }\n}\nclass Main {\n  public static void main(String[] args) {\n    Student s = new Student();\n    s.display();\n  }\n}`,
    output: "Hello Student",
    practice: "Create a Student class with a display method."
  },
  {
    title: "Inheritance",
    explanation: "Inheritance allows one class to acquire the properties and methods of another class.",
    syntax: `class Child extends Parent { }`,
    code: `class Animal {\n  void eat() {\n    System.out.println("Eating");\n  }\n}\nclass Dog extends Animal { }\nclass Main {\n  public static void main(String[] args) {\n    Dog d = new Dog();\n    d.eat();\n  }\n}`,
    output: "Eating",
    practice: "Create a parent class Vehicle and a child class Car."
  },
  {
    title: "Polymorphism",
    explanation: "Polymorphism allows the same method name to perform different tasks through method overloading or overriding.",
    syntax: `void display(int a) { }`,
    code: `class Main {\n  void display(int a) {\n    System.out.println(a);\n  }\n  void display(String a) {\n    System.out.println(a);\n  }\n  public static void main(String[] args) {\n    Main obj = new Main();\n    obj.display(10);\n    obj.display("Java");\n  }\n}`,
    output: "10\nJava",
    practice: "Create two methods with the same name but different parameters."
  }
],

Python: [
  {
    title: "Introduction to Python",
    explanation: "Python is a simple, high-level programming language used in AI, web development, automation and data science.",
    syntax: `print("Hello World")`,
    code: `print("Hello World")`,
    output: "Hello World",
    practice: "Write a Python program to print your name."
  },
  {
    title: "Variables and Data Types",
    explanation: "Variables store values. Python supports integers, floats, strings and booleans.",
    syntax: `name = "Jack"\nage = 20`,
    code: `name = "Jack"\nage = 20\nprint(name)\nprint(age)`,
    output: "Jack\n20",
    practice: "Create variables to store your name, age and percentage."
  },
  {
    title: "Operators",
    explanation: "Operators perform arithmetic, comparison and logical operations on values.",
    syntax: `a + b`,
    code: `a = 10\nb = 5\nprint(a + b)\nprint(a * b)`,
    output: "15\n50",
    practice: "Write a program to perform addition, subtraction and multiplication."
  },
  {
    title: "Conditional Statements",
    explanation: "Conditional statements execute different blocks of code based on conditions.",
    syntax: `if condition:\n    statement`,
    code: `age = 18\nif age >= 18:\n    print("Eligible")\nelse:\n    print("Not Eligible")`,
    output: "Eligible",
    practice: "Write a program to check whether a number is positive or negative."
  },
  {
    title: "Loops",
    explanation: "Loops execute a block of code repeatedly. Python supports for and while loops.",
    syntax: `for i in range(5):\n    print(i)`,
    code: `for i in range(1, 6):\n    print(i)`,
    output: "1\n2\n3\n4\n5",
    practice: "Write a program to print numbers from 1 to 10."
  },
  {
    title: "Functions",
    explanation: "Functions are reusable blocks of code that perform specific tasks.",
    syntax: `def function_name():\n    statement`,
    code: `def greet():\n    print("Welcome to Python")\ngreet()`,
    output: "Welcome to Python",
    practice: "Create a function that adds two numbers."
  },
  {
    title: "Lists and Tuples",
    explanation: "Lists and tuples store multiple values. Lists are changeable, while tuples are unchangeable.",
    syntax: `numbers = [10, 20, 30]`,
    code: `numbers = [10, 20, 30]\nprint(numbers)\nprint(numbers[0])`,
    output: "[10, 20, 30]\n10",
    practice: "Create a list of five student names and print them."
  },
  {
    title: "Dictionaries and Sets",
    explanation: "Dictionaries store data in key-value pairs, while sets store unique values.",
    syntax: `student = {"name": "Jack"}`,
    code: `student = {"name": "Jack", "age": 20}\nprint(student["name"])\n\nnumbers = {1, 2, 2, 3}\nprint(numbers)`,
    output: "Jack\n{1, 2, 3}",
    practice: "Create a dictionary containing student name, age and marks."
  },
  {
    title: "String Handling",
    explanation: "Strings are sequences of characters. Python provides methods to modify and manipulate strings.",
    syntax: `text.upper()`,
    code: `text = "python programming"\nprint(text.upper())\nprint(len(text))`,
    output: "PYTHON PROGRAMMING\n18",
    practice: "Write a program to convert a string into uppercase and lowercase."
  },
  {
    title: "Object-Oriented Programming",
    explanation: "OOP organizes programs using classes and objects. It supports inheritance, encapsulation and polymorphism.",
    syntax: `class Student:\n    pass`,
    code: `class Student:\n    def display(self):\n        print("Hello Student")\n\ns = Student()\ns.display()`,
    output: "Hello Student",
    practice: "Create a Student class with name and age attributes."
  }
],
   

HTML: [
  {
    title: "Introduction to HTML",
    explanation: "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.",
    syntax: "<!DOCTYPE html>\n<html>\n<body>\n  Content goes here\n</body>\n</html>",
    code: `<!DOCTYPE html>
<html>
<body>
  <h1>Hello World!</h1>
  <p>Welcome to HTML.</p>
</body>
</html>`,
    output: "Hello World!\nWelcome to HTML.",
    practice: "Create a simple HTML page displaying your name."
  },
  {
    title: "HTML Headings and Paragraphs",
    explanation: "Headings are used to display titles. HTML provides six heading levels, from h1 to h6. The p tag creates paragraphs.",
    syntax: "<h1>Heading</h1>\n<p>Paragraph</p>",
    code: `<h1>My College</h1>
<h2>About Us</h2>
<p>Welcome to my college website.</p>`,
    output: "My College\nAbout Us\nWelcome to my college website.",
    practice: "Create a page with three different headings and two paragraphs."
  },
  {
    title: "HTML Text Formatting",
    explanation: "HTML provides tags to format text. Examples include bold, italic, underline and highlighted text.",
    syntax: "<b>Bold</b>\n<i>Italic</i>\n<u>Underline</u>\n<mark>Highlighted</mark>",
    code: `<p><b>Bold Text</b></p>
<p><i>Italic Text</i></p>
<p><u>Underlined Text</u></p>
<p><mark>Highlighted Text</mark></p>`,
    output: "Displays bold, italic, underlined and highlighted text.",
    practice: "Create a paragraph using at least four text formatting tags."
  },
  {
    title: "HTML Links and Images",
    explanation: "The anchor tag creates hyperlinks. The img tag displays images on a webpage.",
    syntax: '<a href="URL">Link Text</a>\n<img src="image.jpg" alt="Description">',
    code: `<a href="https://www.google.com">Visit Google</a>
<br>
<img src="photo.jpg" alt="My Photo" width="150">`,
    output: "Displays a clickable Google link and an image if photo.jpg is available.",
    practice: "Create a webpage containing one hyperlink and one image."
  },
  {
    title: "HTML Lists",
    explanation: "HTML supports ordered lists, unordered lists and description lists to organize information.",
    syntax: "<ul><li>Item</li></ul>\n<ol><li>Item</li></ol>",
    code: `<h3>Programming Languages</h3>
<ul>
  <li>C</li>
  <li>Java</li>
  <li>Python</li>
</ul>
<ol>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`,
    output: "Displays an unordered list and an ordered list of programming languages.",
    practice: "Create an ordered list of five subjects and an unordered list of five hobbies."
  },
  {
    title: "HTML Tables",
    explanation: "Tables organize information into rows and columns using table, tr, th and td tags.",
    syntax: "<table>\n<tr><th>Heading</th></tr>\n<tr><td>Data</td></tr>\n</table>",
    code: `<table border="1">
<tr>
  <th>Name</th>
  <th>Age</th>
</tr>
<tr>
  <td>John</td>
  <td>20</td>
</tr>
<tr>
  <td>Mary</td>
  <td>21</td>
</tr>
</table>`,
    output: "Displays a table with Name and Age columns and two data rows.",
    practice: "Create a student marks table with three columns and three student records."
  },
  {
    title: "HTML Forms and Input Fields",
    explanation: "Forms collect information from users. Input fields allow users to enter names, email addresses and other details.",
    syntax: '<form>\n<input type="text">\n<input type="submit">\n</form>',
    code: `<form>
  <label>Name:</label>
  <input type="text" placeholder="Enter name">
  <br><br>
  <label>Email:</label>
  <input type="email" placeholder="Enter email">
  <br><br>
  <input type="submit" value="Register">
</form>`,
    output: "Displays a registration form with name, email and submit fields.",
    practice: "Create a registration form with name, email and password fields."
  },
  {
    title: "HTML Semantic Elements",
    explanation: "Semantic elements clearly describe the purpose of webpage sections. Examples include header, nav, main, section and footer.",
    syntax: "<header>Header</header>\n<nav>Navigation</nav>\n<main>Main Content</main>\n<footer>Footer</footer>",
    code: `<header>
  <h1>My Website</h1>
</header>
<nav>Home | About | Contact</nav>
<main>
  <section>
    <h2>About Us</h2>
    <p>Welcome to our website.</p>
  </section>
</main>
<footer>Copyright 2026</footer>`,
    output: "Displays a webpage divided into header, navigation, main content and footer.",
    practice: "Create a webpage using header, nav, main, section and footer elements."
  },
  {
    title: "HTML Audio and Video",
    explanation: "HTML provides audio and video elements to add multimedia content to webpages.",
    syntax: '<audio controls src="audio.mp3"></audio>\n<video controls width="300" src="video.mp4"></video>',
    code: `<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
</audio>
<br>
<video controls width="300">
  <source src="video.mp4" type="video/mp4">
</video>`,
    output: "Displays audio and video players when the media files are available.",
    practice: "Create a webpage containing one audio player and one video player."
  },
  {
    title: "HTML Iframes and Entities",
    explanation: "An iframe embeds another webpage or document. HTML entities display reserved characters and special symbols.",
    syntax: '<iframe src="URL"></iframe>\n&lt; &gt; &amp; &copy;',
    code: `<h2>Embedded Webpage</h2>
<iframe src="https://example.com"
  width="300" height="150">
</iframe>
<p>Copyright &copy; 2026</p>
<p>HTML uses &lt; and &gt; symbols.</p>`,
    output: "Displays an embedded webpage (if permitted) and special HTML characters.",
    practice: "Create a webpage using an iframe and at least three HTML entities."
  }
],


JavaScript: [
  {
    title: "Introduction to JavaScript",
    explanation: "JavaScript is a programming language used to make webpages interactive and dynamic.",
    syntax: "console.log('Hello World');",
    code: `console.log("Hello World!");
console.log("Welcome to JavaScript.");`,
    output: "Hello World!\nWelcome to JavaScript.",
    practice: "Write a JavaScript program to display your name."
  },
  {
    title: "Variables and Data Types",
    explanation: "Variables store data. JavaScript uses let, const and var to declare variables. Common data types include strings, numbers and booleans.",
    syntax: "let name = 'John';\nconst age = 20;",
    code: `let name = "John";
let age = 20;
let isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);`,
    output: "John\n20\ntrue",
    practice: "Create variables to store your name, age and college name."
  },
  {
    title: "JavaScript Operators",
    explanation: "Operators perform arithmetic, comparison and logical operations on values.",
    syntax: "let result = 10 + 5;\nconsole.log(result);",
    code: `let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);`,
    output: "15\n5\n50\n2\n0",
    practice: "Write a program to perform all five arithmetic operations on two numbers."
  },
  {
    title: "Conditional Statements",
    explanation: "Conditional statements execute different blocks of code depending on whether a condition is true or false.",
    syntax: "if(condition) {\n  // statements\n} else {\n  // statements\n}",
    code: `let marks = 75;

if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
    output: "Pass",
    practice: "Write a program to check whether a number is positive or negative."
  },
  {
    title: "Loops in JavaScript",
    explanation: "Loops repeat a block of code. JavaScript supports for, while and do-while loops.",
    syntax: "for(let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
    code: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
    output: "1\n2\n3\n4\n5",
    practice: "Write a program to print numbers from 1 to 10 using a for loop."
  },
  {
    title: "JavaScript Functions",
    explanation: "Functions are reusable blocks of code that perform specific tasks. They can accept parameters and return values.",
    syntax: "function add(a, b) {\n  return a + b;\n}",
    code: `function add(a, b) {
  return a + b;
}

console.log(add(10, 20));`,
    output: "30",
    practice: "Create a function to calculate the square of a number."
  },
  {
    title: "Arrays in JavaScript",
    explanation: "An array stores multiple values in a single variable. Array indexes start from zero.",
    syntax: "let fruits = ['Apple', 'Mango'];",
    code: `let fruits = ["Apple", "Mango", "Orange"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits.length);`,
    output: "Apple\nMango\n3",
    practice: "Create an array containing five student names and display them."
  },
  {
    title: "JavaScript Objects",
    explanation: "Objects store related information as key-value pairs. Object properties can be accessed using dot notation.",
    syntax: "let student = {name: 'John', age: 20};",
    code: `let student = {
  name: "John",
  age: 20,
  course: "BCA"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);`,
    output: "John\n20\nBCA",
    practice: "Create a student object with name, age, course and college properties."
  },
  {
    title: "DOM Manipulation and Events",
    explanation: "The Document Object Model (DOM) allows JavaScript to access and change HTML elements. Events respond to user actions such as button clicks.",
    syntax: "document.getElementById('demo').innerHTML = 'Hello';",
    code: `<p id="demo">Original Text</p>

<button onclick="changeText()">Click Me</button>

<script>
function changeText() {
  document.getElementById("demo").innerHTML =
    "Text Changed!";
}
</script>`,
    output: "Initially displays Original Text. Clicking the button changes it to Text Changed!",
    practice: "Create a button that changes the text of a paragraph when clicked."
  },
  {
    title: "JavaScript ES6 Features",
    explanation: "ES6 introduced modern JavaScript features such as arrow functions, template literals and destructuring.",
    syntax: "const greet = (name) => `Hello ${name}`;",
    code: `const greet = (name) => {
  return \`Hello \${name}!\`;
};

let student = {
  name: "John",
  age: 20
};

console.log(greet(student.name));
console.log(\`Age: \${student.age}\`);`,
    output: "Hello John!\nAge: 20",
    practice: "Write an arrow function that accepts two numbers and returns their sum."
  }
],
};     

  const openLesson = (lesson) => {
    setSelectedLesson(lesson);
  };
  const completeLesson = (lesson) => {
  const lessonId = `${selectedLanguage}-${lesson.title}`;

  if (!completedLessons.includes(lessonId)) {
    const updatedLessons = [...completedLessons, lessonId];

    setCompletedLessons(updatedLessons);

    localStorage.setItem(
      "completedLessons",
      JSON.stringify(updatedLessons)
    );

    alert("Lesson completed! 🎉");
  }
};

   return (
  <div className="learn-page">

    <h1>Learn Coding 📚</h1>

    <p>Choose a programming language to start learning.</p>

    <div className="language-buttons">
      {Object.keys(lessons).map((language) => (
        <button
          key={language}
          onClick={() => {
            setSelectedLanguage(language);
            setSelectedLesson(null);
          }}
          className={
            selectedLanguage === language ? "active-language" : ""
          }
        >
          {language}
        </button>
      ))}
    </div>

    {!selectedLesson && (
    
        <div className="lessons">

          <h2>{selectedLanguage} Lessons</h2>

          {lessons[selectedLanguage].map((lesson, index) => (
            <div
  className={`lesson-card ${
    completedLessons.includes(`${selectedLanguage}-${lesson.title}`)
      ? "completed-lesson"
      : ""
  }`}
  key={index}
>
              <h3>
  {lesson.title}
  {completedLessons.includes(`${selectedLanguage}-${lesson.title}`) && " ✅"}
</h3>

              <p>{lesson.explanation}</p>

              <button
                className="start-lesson"
                onClick={() => openLesson(lesson)}
              >
                Start Lesson →
              </button>

            </div>
          ))}

        </div>
      )}

      {selectedLesson && (
        <div className="lesson-content">

          <button
            className="back-button"
            onClick={() => setSelectedLesson(null)}
          >
            ← Back to Lessons
          </button>

          <h2>{selectedLesson.title}</h2>

          <h3>📖 Explanation</h3>
          <p>{selectedLesson.explanation}</p>

          <h3>📌 Syntax</h3>
<pre>
  <code>{selectedLesson.syntax || "Refer to the example code below."}</code>
</pre>

<h3>💻 Example Code</h3>
<pre>
  <code>{selectedLesson.code}</code>
</pre>

<h3>🖥️ Expected Output</h3>
<pre>
  <code>{selectedLesson.output || "Output depends on the program input."}</code>
</pre>

          <h3>📝 Practice Question</h3>
          <p>{selectedLesson.practice}</p>
          <button
  className="complete-lesson-button"
  onClick={() => completeLesson(selectedLesson)}
>
  ✅ Mark Lesson as Completed 
          </button>

        </div>
      )}

    </div>
  );
}

export default LearnCoding;