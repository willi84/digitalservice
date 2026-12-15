---
id: ADR-006
version: 1.0.0
title: TypeScript
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [typescript]
---

- ## 📜 Context

TypeScript is used in the project to provide static typing, improve code quality,
and enhance developer productivity. This ADR outlines the approach and conventions.

## 🗃️ References

- [TypeScript](https://www.typescriptlang.org/) - TypeScript official website

## 🤝 Decisions

- Use TypeScript for all new code in the project.
- Configure TypeScript to output ES modules.
- Use `tsconfig.json` to define TypeScript compiler options.
- Prefer `.ts` file extensions for TypeScript files.
- Avoid generating unnecessary `.js` files in the output.
- Use type definitions from `@types` packages where available.
- use the shared `@robert.tools/typings` package for common type definitions
- Enable strict type checking to catch potential issues early.
- use `jiti` to run `eslint.config.ts` with ESM support
- tsx to easily execute TypeScript files without .js output files
- use typescript `>5.9` for better type inference and improved language features
- use `ts-node` to transpile `.eleventy.config.ts`
