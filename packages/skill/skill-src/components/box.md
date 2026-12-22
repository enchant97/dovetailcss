# Box
## Class Names

- component: `box`
- elevation: `box-1`, `box-2`, `box-3`
- padding: `box-xs`, `box-sm`, `box-lg`, `box-xl`

## Syntax

```html
<div class="box {MODIFIER}">I'm a Box</div>
```

## Rules
- `{MODIFIER}` are optional, it can include one class name from each category (elevation, padding)
- If no modifiers are added, the root color will be used (no elevation)

## CSS Variables

| Name | CSS Variable |
| :-   | :-           |
| Background Color | `--box-color` |
| Font Color  | `--box-color-content` |
| Border Color | `--box-border-color` |
| Padding | `--box-padding` |
