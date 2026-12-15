---
id: ADR-011
version: 1.0.0
title: Backend
status: accepted
date: 2026-12-01
authors:
  - Robert Willemelis
tags: [backend]
---

## 📜 Context

This ADR describes the structure of the backend.

## 🤝 Decisions

- **base folder:** `src/backend` for the backend source code
- **component-based architecture:** like Angular to understand dependencies
- **TypeScript:** for type safety and better development experience
- **npm libraries:** re-use components as npm libraries if possible
- **apps:** each backend app resides in `src/backend/apps/<app-name>`
- **shared components:** shared components reside in `src/backend/_shared`

### 🗂️ Apps

- **folder:** `src/backend/apps/<app-name>`
- **start file:** `index.ts` (important to run start_app)
- run the app with `npm run start_app <app-name>` (e.g. `npm run start_app test`)
- create a build task entry in `src/setup/scripts/config.ts`
- consider inline documentation with `index.md`
