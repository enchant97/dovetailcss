# Text Input
## Class Names

- component: `input`
- color: `input-primary`, `input-secondary`, `input-info`, `input-success`, `input-warning`, `input-error`
- size: `input-xs`, `input-sm`, `input-lg`, `input-xl`
- behavior: `disabled`

## Syntax

```html
<input class="input {MODIFIER}" type="text" placeholder="Type text here...">
```

## Rules
- `{MODIFIER}` are optional, it can include one class name from each category (color, size and behavior)
- If no modifiers are added a neutral look will be applied
- A input can be applied to: `<input>`
- Prefer `disabled` attribute rather than class name

## CSS Variables

| Name | CSS Variable |
| :-   | :-           |
| Background Color | `--input-color` |
| Font Color  | `--input-color-content` |
| Border Color | `--input-border-color` |
| Font Size | `--input-font-size` |
