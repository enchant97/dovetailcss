# Colors

## Background Color

- class pattern: `bg-{COLOR}`
- variable pattern: `--color-{COLOR}`
- sets: `background-color` & `color`
- color: `root`, `base-100`, `base-200`, `base-300`, `neutral`, `primary`, `secondary`, `info`, `success`, `warning`, `error`

### Example

```html
<span class="bg-error">something bad</span>
```

## Foreground Color

- class pattern: `fg-{COLOR}`
- variable pattern: `--color-{COLOR}`
- sets: `color`
- color: `root`, `base-100`, `base-200`, `base-300`, `neutral`, `primary`, `secondary`, `info`, `success`, `warning`, `error`

### Example

```html
<span class="fg-success">something good</span>
```

### Rules
- Avoid using foreground colors as it may not be accessibility friendly. Use background color where possible.
