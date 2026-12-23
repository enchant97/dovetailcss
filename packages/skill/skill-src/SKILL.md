---
name: dovetailcss
description: Official DovetailCSS framework skill. Use when installing DovetailCSS, or when writing or reviewing HTML, JSX or CSS in a project that uses it, including buttons, grouped controls, colors, theming and typography, even if the framework isn't named.
license: MIT
---

# DovetailCSS

DovetailCSS is a CSS-only UI framework/toolkit. It is designed as a solid starting point for providing the base styling and common general purpose components. It is expected to be expanded and customised.

## Feature Shortlist
- CSS reset
- Base styling for most HTML elements, removing the need for "prose"
- Theming with dark/light support
- Components and utilities such as buttons

## Start here

| Task | Guide | Notes |
|---|---|---|
| Install dovetailcss | [install.md](./install.md) | if project does not have dovetailcss, use this guide |
| How to use framework | [usage.md](./usage.md) | naming conventions, and responsive rules |
| Colors and themes | [colors.md](./colors.md) | must read before using colors |

## Core rules
- Never invent class names that aren't in a component/utility file, unless producing a custom one
- Copy the HTML structure from the component file exactly.
- Prefer a utility class or variable over custom CSS when one exists.
- Use semantic color names (`primary`, `error`), never raw hex values.
- Add custom styling into the relevant CSS layer

## Components

Read the matching file before using a component.

- [Box](components/box.md)
- [Button](components/button.md)
- [Join](components/join.md)
- [Label](components/label.md)
- [Text Input](components/text-input.md)

## Utilities

Read the matching file before using a utility.

- [Color](utils/color.md)
- [Typography](utils/typography.md)

## When something isn't covered

If a component or class isn't listed here, say so rather than guessing a class name. Suggest building it and placing in the correct CSS layer.
