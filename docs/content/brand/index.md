---
title: Colors and type
icon: palette
order: 4
---

Import colors by name from `@xlonglink/core/brand`.

```ts
import { amber, chalk } from '@xlonglink/core/brand';
```

## Handwriting

Import the stylesheet once. It includes Caveat Variable and the color palette.

```css
@import '@xlonglink/core/brand/styles.css';

.note {
    font-family: var(--longlink-handwriting);
    color: var(--longlink-amber);
}
```
