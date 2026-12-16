---
title: Brand
section: Packages
icon: palette
order: 3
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

## Assets

Use the dark variant on a dark background.

```ts
import logo from '@xlonglink/brand/assets/longlink-logo-dark.svg';
import { arrow, underline } from '@xlonglink/brand/ink';
```
