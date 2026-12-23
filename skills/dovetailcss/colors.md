# Colors

## Color Names

- `root`
- `root-content`
- `base-100`
- `base-200`
- `base-300`
- `base-content`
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
    :root {
        --color-neutral--dark: black;
        --color-neutral-content--dark: white;
        --color-neutral--light: white;
        --color-neutral-content--light: black;
    }
}
```
