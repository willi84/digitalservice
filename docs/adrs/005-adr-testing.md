---
id: ADR-005
version: 1.0.0
title: Testing
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [testing]
---

## 📜 Context

Testing is an essential part of the development process to ensure code quality,
catch bugs early, and maintain confidence in the system's behavior. This ADR
outlines the approach and tools used for testing in the project.

## 🤝 Decisions

- test files are located in each component folder to keep tests close to the code
- **methodology:** use Test-Driven Development (TDD) where possible (e.g. npm libs)
- **tool:** wallaby (open source license) to get instant feedback in the IDE

### 🗂️ Unit-tests

- **naming convention:** `*.spec.ts`
- **tool:** jest
- avoid jsdom as much as possible
- mock the file system in tests using `mock-fs`
- mock API calls as wallaby automatically call them and could run into API limits
- reference namespace in jest.d.ts for type definitions
- use `@robert.tools/testing` for shared testing utilities

### 🗂️ E2E-tests

- **naming convention:** `*.e2e.ts`
- **tool:** testcafe (node-based test runner)

### 🗂️ Knowledge

- **jest**: for testing the code (rules are in `jest.config.js`)
- **@types/jest**: for type definitions of jest
- **ts-jest**: for transpiling the tests to js on the fly
- **mock-fs**: for mocking the file system in tests
- **jest-environment-jsdom**: for simulating the browser environment in tests
- **jest.d.ts**: for referencing the namespace for type definitions

## 🔮 Future Considerations

- [ ] Test for component libraries
- [ ] Test for atomic design components
- [ ] End-to-end testing

## 🔗 Links

- [Jest](https://jestjs.io/) - JavaScript testing framework
- [Wallaby](https://wallabyjs.com/) - Visual test runner in the IDE
- [TestCafe](https://testcafe.io/) - End-to-end testing framework
- [@robert.tools/testing](https://www.npmjs.com/package/@robert.tools/testing) -
  Shared testing utilities
