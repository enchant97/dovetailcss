---
name: dovetailcss
description: Offical dovetailcss framework skill. Used when you write/review HTML or JSX code.
license: MIT
---

# DovetailCSS

DovetailCSS is a CSS-only framework, with base styling, utilities and components.

## Start here

- Read `usage.md` for naming conventions, and responsive rules.
- Read `colors.md` before choosing any color or theme value.
- Before writing markup for a component, read its file in the index below.

## Core rules
- Never invent class names that aren't in a component/utility file
- Copy the HTML structure from the component file exactly.
- Prefer a utility class or variable over custom CSS when one exists.
- Use semantic color names (`primary`, `error`), never raw hex values.

## Components

Read the matching file before using a component.

- [Button](components/button.md)

## Utilities

Read the matching file before using a utility.

- [Color](utils/color.md)
- [Typography](utils/typography.md)
- [Join](utils/join.md)

## When something isn't covered

If a component or class isn't listed here, say so rather than guessing a class name. Suggest building it and placing in the correct layer.
