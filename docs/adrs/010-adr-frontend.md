---
id: ADR-010
version: 1.0.0
title: Frontend
status: accepted
date: 2026-12-01
authors:
  - Robert Willemelis
tags: [frontend]
---

## 📜 Context

This ADR describes the structure of the frontend.

## 🤝 Decisions

- **base folder:** `src/frontend` for the backend source code
- **component-based architecture:** like Angular to understand dependencies
- **TypeScript:** for type safety and better development experience
- **npm libraries:** re-use components as npm libraries if possible
- **atomic design:** use atomic design approach for structuring components
- **component macro:** [^component-macro] globally available in eleventy.config
- **run the frontend:** use `npm run dev` or `npm run build`

### 🗂️ Pages

- **folder:** `src/frontend/pages`
- **configuration:**
  - layout: template to use
  - navigation: if the navigation should be shown
  - footer: if the footer should be shown
  - menu (label, emoji, order): menu item to be automatically shown

### 🗂️ Components

- **folder:** `src/frontend/components`
- organize in atomic design structure (atoms, molecules, organisms)
- all files of a component in the same folder
- use an infix for component file names (e.g., `button.atoms.ts`)
- install global components with `npm install --save @robert.tools/atom-text`
- organize shared components in the components folder

### 🗂️ CSS

- use CSS variables for consistent theming and styling
- start point: `src/frontend/shared/index.css`
- referendce either files from the components folder or from `@robert.tools`

### 🗂️ TS

- start point: `src/frontend/main.ts`
- referendce either files from the components folder or from `@robert.tools`
- the CSS (`_shared/index.css`) should be imported in the main TypeScript file

### 🗂️ Assets

- folder: `src/frontend/assets`
- includes images and bootstrap files
- prefer SVGs
- use `svg--primary` class to color SVGs with the primary theme color

### 🗂️ PWA

- webmanifest:  `manifest.webmanifest` located in `src/frontend`
- service worker: `sw.ts` located in `src/frontend/assets`
- own vite configuration for transpiling sw-file: `vite.sw.config.ts`

## 🔮 Future Considerations

- [ ] update bootstrap to newest version
- [ ] update to eleventy 3

## 🔗 Links

- [Atomic Design](https://atomicdesign.bradfrost.com/) - Atomic design methodology
- [Eleventy 1.0](https://www.11ty.dev/docs/) - Eleventy documentation
- [Bootstrap 5.3.3](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

[^component-macro]: [component macro](https://github.com/robert-tools/template-component)
