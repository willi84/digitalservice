---
id: ADR-008
version: 1.0.0
title: Folder Structure
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [folder structure]
---

## 📜 Context

The folder structure defines how the project's files and directories are
organized, ensuring clarity and maintainability.

## 🗃️ References

- 👉 [Frontend Folder Structure](./010-adr-frontend.md)
- 👉 [Backend Folder Structure](./011-adr-backend.md)
- 👉 [Setup Folder Structure](./012-adr-setup-scripts.md)

## 🤝 Decisions

- all frontend code should reside under `src/frontend` in a component-based structure
- all backend code should reside under `src/backend` in a app-based structure
- all shared backend code should reside under `src/backend/_shared` for
  reusability or as `@robert.tools` package
- all shared frontend code should reside under `src/frontend/_shared` for
  reusability or as `@robert.tools` package
- all documentation should reside under `docs` for clarity and maintainability
- ADRs should reside under `docs/adrs` and describe the architectural decisions
  made in the project
- all setup scripts and configuration should reside under `src/setup`
  - linter configuration: `src/setup/linter/index.ts`
  - scripts: `src/setup/scripts/<name>.ts`
  - filter: `src/setup/filter.config.ts` (collection of the filter)
  - shortcodes: `src/setup/shortcodes/vite.shortcode.config.ts`
- all data should reside under `src/_data` or generated dynamically as needed to
  this folder
- all github related configuration should reside under `.github`
