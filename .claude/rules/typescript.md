---
paths: ["**/*.ts"]
description: Coding standards for TypeScript
---

# TypeScript

- Write application code in TypeScript.
- Never use explicit or implicit `any`. Treat untrusted input as `unknown` and validate it before use.
- Prefer type inference. Add explicit types where they clarify a public contract. Narrow values before use and reserve type assertions for guarantees the compiler cannot verify.
- Prefer `type` for simple local shapes, unions, and other type expressions. Prefer `interface` for shared object contracts or objects intended for extension.
- Use named function declarations at module scope and method syntax for methods. Reserve arrow functions for callbacks and local functions inside another function or method.
- Prefer named exports unless a framework or integration requires a default export.
- Use descriptive names, including callback parameters. Avoid cryptic abbreviations.
- Omit comments and JSDoc by default. Use a short comment only to explain a non-obvious decision.