# Issues Faced & Technical Notes

During the implementation of this assignment, several key JavaScript behaviors were explored, leading to specific challenges that required careful handling.

## 1. Scoping & Hoisting (`var` vs `let`)
- **Issue**: Attempting to log a `var` variable before its declaration returns `undefined`, which can lead to silent bugs. In contrast, `let` and `const` throw a `ReferenceError` due to the Temporal Dead Zone (TDZ).
- **Resolution**: Wrapped initial logging tests in `try/catch` blocks to prevent the script from crashing while demonstrating hoisting differences.

## 2. Redeclaration Errors
- **Issue**: `var` allows redeclaring the same variable multiple times in the same scope. However, `let` and `const` throw a `SyntaxError` if redeclared. This made it difficult to test multiple declarations in a single script.
- **Resolution**: Used the `eval()` function inside `try/catch` blocks to test `let` and `const` redeclarations dynamically without halting the main execution flow.

## 3. `const` Reassignment in Loops
- **Issue**: Using `const` as a loop iterator (e.g., `for (const k = 0; k < 5; k++)`) causes a `TypeError` after the first iteration because the loop attempts to increment (reassign) the constant.
- **Resolution**: Wrapped the loop in a `try/catch` block to capture the failure as a teaching point for why `let` should be used for loop indices.

## 4. Arrow Function `this` Context
- **Issue**: When using an arrow function as an object method, `this` does not refer to the object itself but to the surrounding lexical scope (usually the global object or `undefined` in strict mode). This resulted in `this.name` being undefined.
- **Resolution**: Used a regular function for the method where `this` binding was required, demonstrating the fundamental difference between the two function types.

## 5. Closure in Loops (The `var` problem)
- **Issue**: Using `var` in a loop with a `setTimeout` resulted in all callbacks printing the final value of the iterator (e.g., `5`), because `var` has function scope. 
- **Resolution**: Observed that `let` correctly binds a new value for each iteration due to its block scope, ensuring the `setTimeout` logs the expected values (`0, 1, 2, 3, 4`).
