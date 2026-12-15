---
id: ADR-015
version: 1.0.0
title: PWA
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [pwa]
---

## 📜 Context

Describing the setup and configuration of the Progressive Web App (PWA) for the
project.

## 🤝 Decisions

- service worker: `sw.ts` located in `src/frontend/assets`
- webmanifest: `manifest.webmanifest` located in `src/frontend`
- own vite configuration for transpiling sw-file: `vite.sw.config.ts`
- registration of service worker in the main TypeScript file (`main.ts`)
- implement service-worker caching strategies and offline support in `@robert.tools/service-worker`
- use a component to verify service worker registration and status in `@robert.tools/atom-sw-status`
- version of Service-Worker according to package.json of the library

### Service Worker Status

- Service-Worker active: `🟢 available <VERSION>`
- Service-Worker inactive: `🔴 not available`
- Service-Worker waiting: `🟠 waiting`
- Service-Worker offline: `⚪ offline`
- Service-Worker not supported: `⚪ not supported`
