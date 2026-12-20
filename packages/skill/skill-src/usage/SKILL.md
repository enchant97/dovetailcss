---
description: Usage rules to follow when using dovetailcss
---

# Usage

## Usage Rules
- To style an element away from the base styling add the component class name and any applicable modifier names
- If the current classes cannot make the necessary change create custom utility classes, using available theme CSS variables where possible
- If dovetailcss does not have a applicable component, create a custom one using available theme CSS variables where possible and place in the "components" layer
- If the user wants a particular look: adjust theme variable, or add custom CSS to components to style them to suit.

## Change Component Style

```css
@layer components {
    .btn {
       border-width: 2px;
    }
}
```
