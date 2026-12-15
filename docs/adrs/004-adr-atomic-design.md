---
id: ADR-004
version: 1.0.0
title: Atomic Design
status: accepted
date: 2026-11-30
authors:
  - Robert Willemelis
tags: [design]
---

## 📜 Context

The Atomic Design methodology breaks down the user interface into smaller,
reusable components and make dependencies between them explicit.

## 🤝 Decisions

- Adopt atomic design methodology for UI components.
- Define clear hierarchy of atoms, molecules, organisms, templates, and pages.
- Ensure reusability and consistency across the design system.
- Maintain separation of concerns between different component levels.
- each component should have the type in the file name like `button.atom.ts`
  to make it easier to highlight the files in the correct color in the editor
- each component level should have its own folder, e.g.,
  `atoms`, `molecules`, `organisms`, `templates`, `pages`
- mark each component with an attribute like `data-component="atom.button"`
  to make origin clearly visible

## 🔮 Future Considerations

- adopt automation from another project in a separate npm library
- provide a little tool to visualize the component hierarchy

## 🔗 Links

- [Atomic Design Methodology](http://bradfrost.com/blog/post/atomic-web-design/)
- [Figma Design System](https://www.figma.com/design/7KLZ1SwTvaTxqttrLKnZXu/Design-System-ICONS?node-id=0-1&p=f&t=AHtW0Z5DjzhgWn1Z-0)
