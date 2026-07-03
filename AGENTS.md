./CODE_GUIDELINES.md

* Keep one function or class per file.
* Avoid over-abstraction.
* Each new function should be more than 10 lines long; otherwise, inline the logic.
* Use explicit types. Function definitions must include parameter and return types, and variables should have explicit type annotations where helpful.
* Always write JSDoc for every new class or function.
* Reuse existing functions and classes whenever possible. Check `math-utils` before adding new math-related logic.
* Avoid patterns like `type[number]`; find the actual named type from module or local code.

## A good pr is one that removes more lines of code than it adds.
