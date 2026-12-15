---
id: ADR-001
version: 1.0.0
title: Overview of all ADRs
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [summary, overview]
---

## 📜 Context

All ADRs related to the project are summarized in this document, providing an
overview of the decisions made and the context behind them.

## 🗃️ References

- ✅️ [ADR-002: Architecture](./002-adr-architecture.md) - Base architecture
- ✅️ [ADR-003: Components](./003-adr-components.md) - Component model
- ✅️ [ADR-004: Atomic Design](./004-adr-atomic-design.md) - Atomic design model
- ✅️ [ADR-005: Testing](./005-adr-testing.md) - Testing approach
- ✅️ [ADR-006: TypeScript](./006-adr-typescript.md) - TypeScript usage approach
- ✅️ [ADR-007: Healthchecks](./007-adr-healthchecks.md) - Healthchecks approach
- ✅️ [ADR-008: Folder Structure](./008-adr-folder-structure.md) - Basic Overview
- ✅️ [ADR-009: Libraries](./009-adr-libraries.md) - reusable npm libraries
- ✅️ [ADR-010: Frontend](./010-adr-frontend.md) - frontend setup
- ✅️ [ADR-011: Backend](./011-adr-backend.md) - backend setup
- ✅️ [ADR-012: Setup Scripts](./012-adr-scripts.md) - setup scripts
- ✅️ [ADR-013: Eleventy](./013-adr-eleventy.md) - Eleventy setup
- ✅️ [ADR-014: Linting](./014-adr-linting.md) - Approach for linting
- ✅️ [ADR-015: PWA](./015-adr-pwa.md) - Progressive Web App setup

## 🤝 Decisions

- Split each architectural decision into its own ADR file for better
  organization and traceability.
- Maintain a clear and consistent structure for documenting ADRs.
- Keep each ADR focused on a single decision to ensure clarity and ease of understanding.
- The following heading structure is used for each ADR:

### Structure

| Heading | Description | Requirement |
| --------- | ------------- | --------------------------------------------- |
| 📜 Context | background of the decision. | required |
| 🗃️ References | Lists related documents and resources. | optional |
| 🤝 Decisions | specific decision and its implications. | required |
| 🔮 Future Considerations | Notes any potential future changes. | optional |
| 🔗 Links | Provides relevant links related to the ADR. | optional |
