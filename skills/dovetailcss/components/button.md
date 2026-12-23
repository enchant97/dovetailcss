# Button
## Class Names

- component: `btn`
- color: `btn-primary`, `btn-secondary`, `btn-info`, `btn-success`, `btn-warning`, `btn-error`
- style: `btn-ghost`, `btn-link`, `btn-square`, `btn-circle`, `btn-block`
- size: `btn-xs`, `btn-sm`, `btn-lg`, `btn-xl`
- behavior: `disabled`

## Syntax

```html
<button class="btn {MODIFIER}">Button</button>
```

## Rules
- `{MODIFIER}` are optional, it can include one class name from each category (color, style, size and behavior)
- If no modifiers are added a neutral look will be applied
- A button can be applied to: `<button>`, `<a>` and `<input>`
- Prefer `disabled` attribute rather than class name

## CSS Variables

| Name | CSS Variable |
| :-   | :-           |
| Background Color | `--btn-color` |
| Font Color  | `--btn-color-content` |
| Border Color | `--btn-border-color` |
| Font Size | `--btn-font-size` |
