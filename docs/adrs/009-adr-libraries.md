---
id: ADR-009
version: 1.0.0
title: NPM Libraries
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [libraries, npm, reusable, typescript]
---

## 📜 Context

NPM libraries should provide reusable functionality that can be shared across
different projects, reducing duplication and avoiding cross dependencies.

## 🤝 Decisions

- all libraries should follow a consistent structure and naming convention
- main github organisation is `github.com/robert-tools`
- npm scope: `@robert.tools`
- avoid external dependencies as much as possible
- setup template: [sample library](https://github.com/robert-tools/sample)
- setup script: [setup library](https://github.com/robert-tools/setup)
- use as much TypeScript as possible for type safety and maintainability
