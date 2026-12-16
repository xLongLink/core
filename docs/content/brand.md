---
title: Brand
section: Packages
icon: palette
order: 3
updated: '2026-12-16'
---

## Colors

Import colors by name from `@xlonglink/brand/colors`.

```ts
import { amber, chalk } from '@xlonglink/brand/colors';
```

## Handwriting

Import the stylesheet once. It includes Caveat Variable and the color palette.

```css
@import '@xlonglink/brand/styles.css';

.note {
    font-family: var(--longlink-handwriting);
    color: var(--longlink-amber);
}
```

## React illustrations

Use `Sketch` for chalk lines, `Hatch` for shading and `Stroke` for accents.
Pass text as `overlay` to keep it sharp.

```tsx
import { Sketch, Hatch, Stroke } from '@xlonglink/brand/react';

export function Note() {
    return <Sketch viewBox="0 0 200 100" aria-hidden="true">
        <Hatch d="M20 20h160v60H20z" />
        <Stroke color="amber" d="M40 50h120" />
    </Sketch>;
}
```

## Assets

Use the dark variant on a dark background.

```ts
import logo from '@xlonglink/brand/assets/longlink-logo-dark.svg';
import { arrow, underline } from '@xlonglink/brand/ink';
```
