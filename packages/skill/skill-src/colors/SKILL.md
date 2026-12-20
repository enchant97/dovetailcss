---
description: Color rules that must be used in dovetailcss
---

# Colors

## Color Names

- `neutral`
- `neutral-content`
- `primary`
- `primary-content`
- `secondary`
- `secondary-content`
- `info`
- `info-content`
- `success`
- `success-content`
- `warning`
- `warning-content`
- `error`
- `error-content`

## Color Rules
- dovetailcss adds semantic color names
- use color names in utility classes e.g. `bg-primary` or `fg-primary`
- use color names in css with a css variable e.g. `--color-primary`

## Change Theme
To override the built-in color theme use the "theme" layer and ensure light and dark variants are set.

```css
@layer theme {
    --color-neutral--dark: black;
    --color-neutral-content--dark: white;
    --color-neutral--light: white;
    --color-neutral-content--light: dark;
}
```
