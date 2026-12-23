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

## Build From Source

First clone the repository:

```
git clone --depth 1 https://github.com/enchant97/dovetailcss.git
```

Then run build command:

```
bun run build
```

Copy the contents of the folder `packages/dovetailcss/dist` to project static files.

Then add to head, should be the first stylesheet defined:

```html
<link href="static/dovetailcss.css" rel="stylesheet" type="text/css" />
```
