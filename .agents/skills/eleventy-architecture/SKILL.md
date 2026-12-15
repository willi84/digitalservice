---
name: eleventy-architecture
description: Apply when analyzing, creating, modifying or refactoring Eleventy (11ty) projects using the Robert Tools frontend/backend architecture, Nunjucks, TypeScript or Atomic Design.
---

# Eleventy architecture

## Repository context

- Before planning or editing, inspect the repository structure and relevant local `AGENTS.md` files, including ancestor and target directories.
- Discover applicable `SKILL.md` files in repository skill directories (e.g. `.agents/skills/`, `.codex/skills/`, `skills/`) and load relevant instructions.
- Respect instruction precedence and scope; local project conventions refine these defaults. Do not bypass global approval requirements.
- Apply relevant component-design, typescript, refactoring and documentation skills alongside this skill.
- Inspect Eleventy configuration and existing conventions before introducing paths, dependencies or structural changes.

## Project structure

```text
src/
├── _data/
├── backend/
│   ├── _shared/
│   └── apps/
│       └── api/
│           ├── index.ts
│           └── index.md
├── frontend/
│   ├── _shared/
│   ├── assets/
│   ├── components/
│   │   ├── atom/
│   │   ├── molecule/
│   │   └── organism/
│   ├── pages/
│   ├── templates/
│   ├── main.ts
│   ├── sw.ts
│   └── manifest.webmanifest
└── setup/
    ├── linter/
    └── scripts/
```

## Backend

- Organize independent applications and entry points under `backend/apps/<app>/`.
- Keep application-specific logic within its application; extract reusable backend logic to `backend/_shared/`.
- Follow existing entry-point conventions (e.g. `index.ts` and `index.md`).
- Keep backend logic independent of frontend rendering and browser APIs.

## Frontend

- Use Atomic Design: `atom/` for basic UI elements, `molecule/` for composed elements and `organism/` for larger UI sections.
- Keep component logic, Nunjucks templates, styles, types and tests together in the component folder where applicable.
- Place reusable non-component frontend logic in `frontend/_shared/`.
- Keep pages, layouts/templates and static assets in their respective directories.
- Reuse existing components, macros, filters and package imports before creating alternatives.
- Keep browser entry points and service worker code separate from backend code.

## Data and tooling

- Use `src/_data/` for shared project data; verify how Eleventy exposes it before changing data access.
- Keep development scripts and linter configuration under `src/setup/` according to existing conventions.
- Preserve configured input/output paths, template loaders, build steps and asset handling.
- After approved changes, run relevant available lint, test and Eleventy build checks; report failures and skipped checks.
- Treat the structure above as a default, not a reason to migrate existing files without approval.
