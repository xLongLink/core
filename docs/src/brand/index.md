---
title: Colors and type
icon: palette
order: 4
---

Import colors by name from `@xlonglink/core/brand`.

```js
import { amber, chalk } from '@xlonglink/core/brand';
```

## Typography

Use [Geist Sans](https://vercel.com/font) for interface text, Geist Mono for code, and Caveat for handwritten notes. Import the brand stylesheet once to load all three fonts.

```css
@import '@xlonglink/core/brand/styles.css';

body { font-family: var(--longlink-sans); }
code { font-family: var(--longlink-mono); }

.note {
    font-family: var(--longlink-handwriting);
    color: var(--longlink-amber);
}
```

For Canvas or other JavaScript APIs, import the font family names:

```js
import { sans, mono, handwriting } from '@xlonglink/core/brand';
```
