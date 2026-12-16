---
title: Brand
section: Modules
icon: palette
order: 3
updated: '2026-12-16'
---

Brand defines how LongLink draws lines, shading and accents.
Your project supplies the shapes, layout and labels.

## React icons

Import icons by their Lucide names. They inherit the text color and use LongLink’s outline width.

```tsx
import { Search } from '@xlonglink/core/icons';

<button aria-label="Search">
    <Search size={20} aria-hidden />
</button>
```

Core generates the paths at build time. Use `color` or `strokeWidth` to override the defaults.

## Draw without React

Pass SVG path data to `draw`. Use the returned paths in SVG or Canvas.
The same input produces the same strokes on every frame.

```ts
import { draw, hatchOpacity, strokeWidth } from '@xlonglink/core/drawing';
import { chalk } from '@xlonglink/core/brand';

const { outline, shading } = draw('M20 20h160v60H20z', 'hatch');
ctx.save();
ctx.strokeStyle = chalk;
ctx.lineWidth = strokeWidth.hatch;
ctx.globalAlpha = hatchOpacity;
ctx.stroke(new Path2D(shading));
ctx.globalAlpha = 1;
ctx.lineWidth = strokeWidth.outline;
ctx.stroke(new Path2D(outline));
ctx.restore();
```

Omit `'hatch'` for an outline alone. Import ready-made paths such as `arrow` and `underline` from `@xlonglink/core/ink`.

## Colors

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

## React illustrations

`Sketch` adds chalk texture to the same paths that `draw` generates.
Use `Hatch` for shading and `Stroke` for lines and accents.
Use `fill={paper}` from `@xlonglink/core/ink` to cover shapes underneath a stroke.
Pass text as `overlay` to keep it sharp.

```tsx
import { Sketch, Hatch, Stroke } from '@xlonglink/core/react';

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
import logo from '@xlonglink/core/assets/longlink-logo-dark.svg';
```
