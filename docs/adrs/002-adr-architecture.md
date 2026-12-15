---
id: ADR-001
version: 1.0.0
title: Overview of all ADRs
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [summary, overview]
---

## 📜 Context

All ADRs related to the project are summarized in this document, providing an
overview of the decisions made and the context behind them.

## 🗃️ References

- 👉 [ADR-003: Components](./003-adr-components.md) - Component model
- 🗂️ [Repository Eleventy with Vite](https://github.com/fpapado/eleventy-with-vite)

## 🤝 Decisions

- **one folder per component:** keep everthing in one place
- **Atomic Design:** follow the atomic design methodology for easier component
  organization and reusability
- **folder structure:** splitting frontend, backend, data, shared components,
  setup and documentation
- **libraries:** create reusable npm libraries for shared functionality across projects
- **starter setup:** the starter setup for this project was inspired by the Eleventy
  with Vite repository and adapted to fit the component model and fully
  typescript support
- **fully typescript:** the project aims to use TypeScript as much as possible
  for type safety and maintainability
- **fully tested:** the project aims to be test driven as much as possible

### dependencies

- **typescript**: needed to run eleventy with typescript
- **tsx**: for running and building the backend apps
- **@types/node**: for type definitions of node modules (e.g. child_process)
- **ts-node**: for transpiling the configs to js on the fly (e.g. project.config.js)
- **@11ty/eleventy**: for the static site generator
- **@typescript-eslint/eslint-plugin**: for creating custom ESLint rules
- **eslint**: for linting the code with ESLint
- **vite**: for building the frontend assets

### Files

#### 📝 configuration files

- **.editorconfig**: EditorConfig configuration for consistent coding styles
- **eleventy.config.ts**: Eleventy configuration file (transpiled by
  `.eleventy.shim.js`) filled with variables from `custom.config.ts`
- **.eleventyignore**: specify which files and directories Eleventy should ignore
- **.gitignore**: specify which files and directories Git should ignore
- **.markdownlint.json**: configuration for linting markdown files
- **.prettierrc**: Prettier configuration for code formatting
- **custom.config.ts**: all variables used for configuring the project
- **eslint.config.cjs**: transform ESLint configuration to CommonJS format
- **eslint.config.ts**: ESLint configuration for linting the code
- **jest.config.js**: Jest configuration for running tests
- **package.json**: npm package configuration file
- **project.config.ts**: main project configuration file
- **tsconfig.eslint.json**: configuration of linted code
- **tsconfig.json**: main TypeScript configuration file for the project
- **vite.config.ts**: Vite configuration for running the development server and
 building frontend assets
- **wallaby.js**: for running tests in the IDE (open source plan)

#### 📝 Type Definitions

- **jest.d.ts**: type definitions for Jest testing framework
- **index.d.ts**: type definitions for the project

#### 📝 other files

- **.github/ISSUE_TEMPLATE**: GitHub issue templates for creating issues
- **PROJECT.json**: project tracking file
- **README.md**: project overview and setup instructions
- **CHANGELOG.md**: project changelog file documenting changes and updates
