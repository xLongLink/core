---
title: Assets
icon: folder
order: 5
---

## React

The logo, wordmark and loaders inherit the text color. Set `color` to override it.

```tsx
import { Loader, Logo, Wordmark } from '@xlonglink/core/react';

<>
    <Logo size={48} />
    <Wordmark width={180} />
    <Loader variant="intro" />
    <Loader variant="outro" />
</>
```

The intro shades the logo in pencil. The outro assembles it along construction lines.
Both show a static logo when reduced motion is enabled.

## Canvas

Use `logoPaths` to draw or animate the four pieces in a 256 × 256 coordinate system.

```ts
import { logoPaths } from '@xlonglink/core/brand';

const pieces = logoPaths.map(path => new Path2D(path));
for (const piece of pieces) ctx.fill(piece);
```
