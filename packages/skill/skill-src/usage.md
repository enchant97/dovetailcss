# Usage

## Usage Rules
- To style an element away from the base styling add the component class name and any applicable modifier names
- If the current classes cannot make the necessary change create custom utility classes, using available theme CSS variables where possible
- If dovetailcss does not have a applicable component, create a custom one using available theme CSS variables where possible and place in the "components" layer
- If the user wants a particular look: adjust theme variable, or add custom CSS to components to style them to suit.

## Layer Structure

The CSS rules are split across several layers:

1. `reset` - Normalize CSS styling across different browsers and remove certain defaults
2. `theme` - Provide CSS variables, used across framework
3. `base` - Provide base html elements with styling
4. `components` - Custom components, built using classes e.g. buttons
5. `utilities` - Utility classes e.g. background color

Any custom CSS that is added to the project should be located in one of these layers.

For example:

```css
@layer theme {
    --color-brand: blue;
    --color-brand-content: white;
}

@layer components {
    /* modify existing component */
    .btn {
       border-width: 2px;
    }

    /* new component modifier */
    .btn.btn-brand {
        --btn-color: var(--color-brand);
        --btn-color-content: var(--color-brand-content);
    }
}
```
