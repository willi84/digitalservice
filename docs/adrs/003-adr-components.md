---
id: ADR-003
version: 1.0.0
title: Component Model
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [component]
---

## 📜 Context

The project follows a component-based architecture like in Angular.

## 🤝 Decisions

- each component is in its own folder containing all necessary files
  (template, styles, scripts, tests)
- with the macro template `@robert.tools/template-component` we can provide an
  easy way to use components
- global reusable components are available at `@robert.tools`
- local components are used within the project in the component folder
- atomic design model for organizing components into atoms, molecules, organisms,
  templates, and pages
