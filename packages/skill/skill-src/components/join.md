# Join

Groups adjacent elements together such as: buttons or inputs. Works by removing inner border radius, keeps all other existing styling.

## Classes

| Class | Role | Notes |
|---|---|---|
| `join` | container | `inline-flex`, horizontal by default |
| `join-item` | child | put on every element inside the group |
| `join-vertical` | modifier on `join` | stacks children in a column |

## Structure

```html
<div class="join">
  <button class="btn join-item">One</button>
  <button class="btn join-item">Two</button>
  <button class="btn join-item">Three</button>
</div>
```

## Vertical

```html
<div class="join join-vertical">
  <button class="btn join-item">One</button>
  <button class="btn join-item">Two</button>
</div>
```

## Rules

- Every direct child needs `join-item`. Without it the radius isn't removed.
- Children must be direct children of `join`. Wrapping them in another element breaks the first/last radius rules.
- `join-vertical` goes on the same element as `join`, not on a wrapper.
- Only the outer corners stay rounded. Don't add custom radius's to `join-item` elements.
- Children can be any component (buttons, inputs, selects), and each keeps its own variants.
