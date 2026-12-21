# Install

## Degit

Using node and degit install into a vendor package.

```
npx degit enchant97/dovetailcss/packages/dovetailcss ./vendor/dovetailcss
```

Add to project dependencies.

Then add to the global CSS file.

```css
@import "dovetailcss";
```

## Build

```
bun run build
```

Copy the contents of the folder `packages/dovetailcss/dist` to project static files.

Then add to head:

```html
<link href="static/dovetailcss.css" rel="stylesheet" type="text/css" />
```
