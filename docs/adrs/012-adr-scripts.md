---
id: ADR-012
version: 1.0.0
title: Setup Scripts
status: accepted
date: 2026-12-01
authors:
  - Robert Willemelis
tags: [setup, scripts]
---

## 📜 Context

It describes the scripts running in the project.

## 🤝 Decisions

- **Typescript**: avoid dependencies with bash scipting and speed up.
- **folder**: `src/setup/scripts`
- use `@robert.tools/task` [^task-lib] for task management
- all apps are stored in `src/setup/scripts/config.ts`
- handle termination signals (SIGINT, SIGTERM) to gracefully shutdown processes

### 🗂️ Task

- run development environment: `npm run dev`
- **task:** wrapper to run a script in the `src/setup/scripts/<task>` folder
- **app:** build application from `src/backend/apps/<app>` using `npm run app <app>`
- **start_app:** starts an application in watch mode

## 🔮 Future Considerations

- [ ] replace start_app task with complete node.js based solution in task-lib

[^task-lib]: [@robert.tools/task](https://www.npmjs.com/package/@robert.tools/task)
