---
id: ADR-013
version: 1.0.0
title: Linting
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [linting]
---

## 📜 Context

Linting helps to keep the code maintainable and ensures consistent code quality
across the project.

## 🤝 Decisions

- **ESLint**: for linting the code (rules are in `.eslintrc.js`)
- **Prettier**: for formatting the code (rules are in `.prettierrc`)
- **PROJECT.json**: for linting with [Project Tracking Record](https://github.com/willi84/project-tracking-record)

### Custom Linter

- **JSDoc**: for documenting the code (rules are in `src/setup/linter/index.ts`)

### config

- eslint.config.ts is loaded via `eslint.config.cjs` using Jiti
- `eslint.config.cjs` is the entry point for ESLint configuration in this project
- prettier rules are defined in `.prettierrc` and referred to by ESLint via `eslint-config-prettier`
