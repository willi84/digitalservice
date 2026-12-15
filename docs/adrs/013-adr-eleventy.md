---
id: ADR-013
version: 1.0.0
title: Eleventy Setup
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [eleventy]
---

## 📜 Context

This ADR describes the setup and configuration of Eleventy within the project.

## 🤝 Decisions

- use TypeScript for Eleventy configuration and setup scripts
- keep eleventy.config.ts short and delegate setup to `src/setup`
- The main eleventy configuration can be found in: `.eleventy.config.ts`
- **project variables**- defined in `project.config.ts`
- **custom variables**- defined in `custom.config.ts`
- filters and shortcodes are generic defined
- **filters** are defined in `src/setup/filter.config.ts`
- **shortcodes** are defined in `src/setup/vite.shortcode.config.ts`
- use nunjucks as the templating engine
- customize the eleventy configuration for the component structure
- make component macro globally available
- configure custom search path to resolve e.g. `@robert.tools` in the
  `node_modules` directory
- outsource static assets pathes to a variable `config.STATIC_ASSETS`
- provide config object for the template

## 🔮 Future Considerations

- [ ] Update Eleventy to a new version when the impact is known
- [ ] npm library for handling menu collection
