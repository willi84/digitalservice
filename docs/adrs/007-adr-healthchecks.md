---
id: ADR-007
version: 1.0.0
title: Healthchecks
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [healthchecks]
---

## 📜 Context

Healthchecks are used to monitor the status and availability of the application
and its dependencies.

## 🤝 Decisions

- use `@robert.tools/health` for implementing healthchecks in the project
- test connection of vite client and localhost server
- test availability of .e.g github to make sure that wallaby, codex and other
  integrations can function properly
- check existance of _site folder to ensure the build output is available
- waiting maximum 10 seconds for each healthcheck to complete
- show all logs at the end and just the necessary logs

## 🔮 Future Considerations

- [ ] monitor running process to ensure critical services are active
- [ ] check html file and config issues
- [ ] implement offline use-case
