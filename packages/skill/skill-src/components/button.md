### Button
#### Class Names

- component: `btn`
- color: `btn-primary`, `btn-secondary`, `btn-info`, `btn-success`, `btn-warning`, `btn-error`
- style: `btn-ghost`, `btn-link`
- behavior: `disabled`
- size: `btn-xs`, `btn-sm`, `btn-lg`, `btn-xl`

#### Syntax

```html
<button class="btn {MODIFIER}">Button</button>
```

#### Rules
- `{MODIFIER}` are optional, it can include one class name from each category (color, style, behavior and size)
- If no modifiers are added a neutral look will be applied
- A button can be applied to: `<button>`, `<a>` and `<input>`
- Prefer `disabled` attribute rather than class name
