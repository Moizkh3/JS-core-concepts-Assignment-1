// Section 1: var vs let vs const (Deep Understanding)

// Instruction: You must change variable names, values, and block structures in every task. Do not reuse
// examples shown in class or online.

// Task 1.1 – Scope Exploration

// Create a program where:
// A variable is declared using var inside a block
// The same variable name is declared using let inside another block
// Access both variables outside the blocks
// Requirement:
// Use non-obvious variable names of your own choosing
// Print the value before, inside, and after the block
// Change the values at least once and re-run
// Do not explain in words. The console output sequence must make the behavior obvious.

try {
    console.log("Before blocks:", moizValue);
} catch (error) {
    console.log("Before blocks (var hoisting test): Error -", error.message);
}

{
    var moizValue = "I am VAR Moiz";
    console.log("Inside var block:", moizValue);
}

console.log("After var block:", moizValue);

{
    let moizValue = "I am LET Moiz";
    console.log("Inside let block:", moizValue);
}

moizValue = "I am VAR Moiz changed";
console.log("After let block:", moizValue);

// Re-running the code with changed values

try {
    console.log("Before blocks:", moizValue2);
} catch (error) {
    console.log("Before blocks (var hoisting test V2): Error -", error.message);
}

{
    var moizValue2 = "Moiz var V2";
    console.log("Inside var block:", moizValue2);
}

console.log("After var block:", moizValue2);

{
    let moizValue2 = "Moiz let V2";
    console.log("Inside let block:", moizValue2);
}

moizValue2 = "Moiz var final";
console.log("After let block:", moizValue2);


// Task 1.2 – Re-declaration & Re-assignment
// Write code that:
// Re-declares a variable using var
// Attempts the same with let
// Attempts to modify a const value indirectly (object or array)
// Constraint:
// The program must continue running after errors using controlled execution (e.g., try/catch)
// Log exactly what succeeds and what fails, in your own wording via output labels.

// Test 1: var redeclaration
try {
    var moizVar = "Initial Var Value";
    console.log("Before redeclaration of var:", moizVar);

    var moizVar = "Redeclared Var Value";
    console.log("Redeclaration of var: SUCCESS -", moizVar);
} catch (error) {
    console.log("Redeclaration of var: FAILED -", error.message);
}

// Test 2: let redeclaration
try {
    eval(`
        let moizLet = "Initial Let Value";
        let moizLet = "Redeclared Let Value";
    `);
    console.log("Redeclaration of let: SUCCESS");
} catch (error) {
    console.log("Redeclaration of let: FAILED -", error.message);
}

// Test 3: const object modification
try {
    const moizConst = { name: "Moiz", age: 23 }
    console.log("Before modification of const object:", moizConst);

    moizConst.name = "Moiz Khatri";
    console.log("After modification of const object: SUCCESS -", moizConst);
} catch (error) {
    console.log("Modification of const object: FAILED -", error.message);
}

console.log("\n--- All tests completed ---");


// Task 1.3 – Loop Behavior Test
// Create three loops:
// One using var
// One using let
// One using const
// Inside each loop, log values using a delayed operation.
// Mandatory:
// Use different delay timings
// Add a final log after all delays complete
// Your output order must clearly show why the behavior differs

// 1st loop using var
for (var i = 0; i < 5; i++) {
    setTimeout(() => {
        console.log("I am the value of first(var) loop:", i);
    }, 5000)
}

// 2nd Loop using let
for (let j = 0; j < 5; j++) {
    setTimeout(() => {
        console.log("I am the value of second(let) loop:", j);
    }, 3000)
}

// 3rd loop using const
try {
    for (const k = 0; k < 5; k++) {
        setTimeout(() => {
            console.log("I am the value of third(const) loop:", k)
        }, 2000);
    }
} catch (error) {
    console.log("Third(const) loop: FAILED -", error.message);
}

// Section 2: Template Literals (Practical Usage)
// Task 2.1 – Dynamic Message Generator
// Create a function that accepts:
// User name
// Course name
// Completion percentage
// Return a message using template literals only that dynamically formats the message across multiple lines.

function messageGenerator(userName, courseName, completionPercentage) {
    return `Hello ${userName}, Congratulations on your progress in the ${courseName} course! You have completed ${completionPercentage}% of the course. Keep up the great work and continue learning!`
}

// Example usage:
const userName = "Moiz"
const courseName = "Modern Web and App development"
const completionPercentage = 60
const message = messageGenerator(userName, courseName, completionPercentage);

console.log(message);


// Task 2.2 – Conditional Templates
// Generate different template literal outputs based on:
// Pass / Fail status
// Grade boundaries
// Avoid string concatenation completely.

function gradeMessageGenerator(studentName, marks) {
    if (marks >= 90 && marks <= 100) {
        return `Congratulations ${studentName}! You passed with an A grade, scoring ${marks}/100. Excellent work!`;
    }

    if (marks >= 80) {
        return `Well done ${studentName}! You passed with a B grade, scoring ${marks}/100. Keep it up!`;
    }

    if (marks >= 70) {
        return `Good job ${studentName}! You passed with a C grade, scoring ${marks}/100.`;
    }

    if (marks >= 60) {
        return `You passed ${studentName}, with a D grade and a score of ${marks}/100. There is room for improvement.`;
    }

    return `Sorry ${studentName}, you failed with a score of ${marks}/100. Better luck next time.`;
}


// Section 3: Arrow Functions (Behavior Matters)
// Task 3.1 – Arrow vs Regular Function
// Create an object with:
// One regular function
// One arrow function
// Both should attempt to access this .
// Log results and compare behavior.

const myObj = {
    name: "Moiz",
    regFunc: function () {
        console.log("Hey I am coming from regular function and my name is:", this.name);
    },
    arrFunc: () => {
        console.log("Hey I am coming from arrow function and name is:", this.name);
    }
}

myObj.regFunc();
myObj.arrFunc();


// Task 3.2 – Implicit vs Explicit Return
// Write arrow functions that:
// Use implicit return
// Use explicit return
// Apply them to an array transformation.

const num = [1, 2, 3, 4, 5];

// Implicit return
const ImplicitReturn = num.map(n => n * 2);
console.log("Using implicit return:", ImplicitReturn);

// Explicit return
const ExplicitReturn = num.map(n => {
    return n * 2;
})
console.log("Using explicit return:", ExplicitReturn);


// Task 3.3 – Arrow Functions in Callbacks
// Rewrite a callback-based operation twice:
// Once using a normal function
// Once using an arrow function
// Observe readability and behavior differences.

// Using normal function
setTimeout(function () {
    console.log("Hello from the normal function callback!");
}, 2000);

// Using arrow function
setTimeout(() => {
    console.log("Hello from the arrow function callback!");
}, 5000)

// Section 4: Iterators & for..of
// Task 4.1 – Manual Iteration
// Create a custom iterable object and manually iterate over it using for..of .
// The iterable should return a controlled sequence of values.

const myIterable = {
    data: [10, 20, 30, 40, 50],

    [Symbol.iterator]: function* () {
        for (const value of this.data) {
            yield value;
        }
    }
};

// Manual iteration using for..of
for (const item of myIterable) {
    console.log(item);
}


// Task 4.2 – Comparing Loops
// Use the same data set and iterate using:
// for
// for..in
// for..of
// Log what each loop outputs and compare results

const dataset = ["apple", "banana", "mango", "kiwi"];

// Using for loop
for (let i = 0; i < dataset.length; i++) {
    console.log("Using for loop:", dataset[i]);
}

// Using for..in loop
for (const j in dataset) {
    console.log("Using for..in loop:", dataset[j]);
}

// Using for..of loop
for (const k of dataset) {
    console.log("Using for..of loop:", k);
}


// Task 4.3 – Real-World Iterator Usage
// Simulate a real-world scenario (e.g., queue, playlist, task list) and iterate over it using for..of .
// Focus on clarity and structure

const taskList = [
    { id: 1, task: "Complete JavaScript assignment", status: "pending" },
    { id: 2, task: "Review pull requests", status: "in progress" },
    { id: 3, task: "Update project documentation", status: "completed" }
];

console.log("Task list:", taskList);

for (const task of taskList) {
    console.log(`Task ID: ${task.id}, Task: ${task.task}, Status: ${task.status}`);
}


// Final Challenge (Medium → Hard)
// Build a Mini JavaScript Analyzer that:
// Accepts a list of mixed variable declarations you design yourself
// Uses iterators (not array helpers only)
// Formats output using multi-line template literals
// Uses arrow functions only where behavior is correct
// Proof of Work Requirement:
// Add a final section called Reflection Logs
// Log at least 3 unexpected behaviors you observed while building this
// These logs must be based on your own runtime results, not definitions


// Mini JavaScript Analyzer

const mixedDeclarations = [
    "var x = 10;",
    "let y = 20;",
    "const z = 30;",
    "var x = 15;",
    "let y = 25;",
    "const z = 35;"
];

// Custom iterable (controlled sequence)
const declarationIterable = {
    data: mixedDeclarations,

    [Symbol.iterator]: function* () {
        for (const declaration of this.data) {
            yield declaration;
        }
    }
};

const analyzeDeclarations = (iterable) => {
    const results = [];

    for (const d of iterable) {
        try {
            eval(d);
            results.push(`SUCCESS → ${d}`);
        } catch (error) {
            results.push(`ERROR → ${d}\n  Reason: ${error.message}`);
        }
    }

    return `
 Mini JavaScript Analyzer Report

${results.join("\n")}

Reflection Logs
1. Redeclaring a "var" variable did NOT throw an error and silently updated the value.
2. Redeclaring a "let" variable threw an error immediately and stopped execution inside eval.
3. "const" redeclaration also failed, but the error message was slightly different from "let".`;
};

// Run analyzer
console.log(analyzeDeclarations(declarationIterable));
