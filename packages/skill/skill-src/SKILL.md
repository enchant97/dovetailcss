---
name: dovetailcss
description: Offical dovetailcss framework skill. Used when you write/review HTML or JSX code.
license: MIT
---

# DovetailCSS

DovetailCSS is a CSS-only framework, with base styling, utilities and components.

## Start here

| Task | Guide | Notes |
|---|---|---|
| Install dovetailcss | [install.md](./install.md) | if project does not have dovetailcss, use this guide |
| How to use framework | [usage.md](./usage.md) | naming conventions, and responsive rules |
| Colors and themes | [colors.md](./colors.md) | must read before using colors |

## Core rules
- Never invent class names that aren't in a component/utility file
- Copy the HTML structure from the component file exactly.
- Prefer a utility class or variable over custom CSS when one exists.
- Use semantic color names (`primary`, `error`), never raw hex values.

## Components

Read the matching file before using a component.

- [Button](components/button.md)
- [Join](utils/join.md)

## Utilities

Read the matching file before using a utility.

- [Color](utils/color.md)
- [Typography](utils/typography.md)

## When something isn't covered

If a component or class isn't listed here, say so rather than guessing a class name. Suggest building it and placing in the correct CSS layer.
