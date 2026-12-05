# Learning Playwright

A personal collection of JavaScript and automation-testing study notes and practice exercises. The repository currently focuses on JavaScript fundamentals and concepts useful when building toward Playwright automation.

## Topics and folders

- `Chapter_01_Basics/` — introductory programs.
- `Chapter_02_JavaScript/` and `Chapter_02_Java_Concepts/` — language concept examples and notes.
- `Chapter_03_Identifier/` — identifiers, naming rules, and comments.
- `Chapter_04_Literal/` — literals, `null`, and `undefined`.
- `Chapter_05_Operator/` — arithmetic, assignment, comparison, logical, ternary, and string operators.
- `Chapter_06_Switch/` and `Loops/` — branching and iteration.
- `Chapter_07_UserInput/` — user input examples.
- `Chapter_08_Fun_Closure/`, `Functions/`, and `Callback/` — functions, scope, closures, callbacks, and arrow functions.
- `Chapter_09_String/` — string operations and practice problems.
- `Arrays/`, `11_MultiDimensions_Array/`, and `10_Objects/` — arrays, multidimensional arrays, patterns, and objects.
- `Class_Object_OOPs/` — classes, constructors, object behavior, and public/private fields.
- `Async_Await/` and `Promise/` — asynchronous JavaScript examples.
- `Export_Import/` — JavaScript modules and imports/exports.
- `TypeScript/` — introductory TypeScript examples and type declarations.
- `Interview_Questions/` and `IQ_Notes/` — interview exercises, quick notes, and command references.

## Getting started

The examples are standalone JavaScript files. Run an individual example with Node.js from the repository root, for example:

```sh
node Chapter_01_Basics/HelloWorld.js
```

Some exercises may prompt for user input or demonstrate a particular concept; check the file before running it.

TypeScript examples are in `TypeScript/`. Compile and run a `.ts` file with the TypeScript compiler and Node.js:

```sh
npx tsc TypeScript/1.ts --target es2022 --module commonjs --outDir dist
node dist/1.js
```

The repository-level `tsconfig.json` provides the shared TypeScript compiler settings. Use `npx tsc --noEmit` to type-check the configured project without generating JavaScript output.

## Tools

- JavaScript and Node.js
- TypeScript
- Visual Studio Code
- Git and GitHub

This is an evolving learning repository. The examples are for practice and revision; Playwright-specific automation coverage can be added as the learning progresses.
