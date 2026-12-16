# LongLink Brand

`@xlonglink/core/brand` defines how LongLink draws illustrations. It controls line weight, roughness, shading and theme colors.
Keep each diagram’s shapes, layout and labels in the project that uses it.

| Import | Use |
| --- | --- |
| `/drawing` | Generate hand-drawn SVG paths for SVG or Canvas |
| `/react` | Compose textured illustrations with `Sketch`, `Stroke` and `Hatch` |
| `/ink` | Reuse arrows, underlines, hatch patterns and theme colors |
| `/brand` | Read palette values |
| `/brand/styles.css` | Load Caveat, CSS variables and masks |
| `/assets/*` | Import logos, wordmarks, loaders and borders |

Only `/react` requires React.

## Use the brand

Import the stylesheet once in a bundler such as Vite. It includes Caveat and the CSS variables.

```ts
import '@xlonglink/core/brand/styles.css';
import logo from '@xlonglink/core/assets/longlink-logo-dark.svg';
import { amber, chalk, handwriting } from '@xlonglink/core/brand';
import { arrow, hatch, underline } from '@xlonglink/core/ink';
```

```css
.annotation {
    color: var(--longlink-amber);
    font-family: var(--longlink-handwriting);
}
```

## Draw on Canvas

Use `draw` to sketch a path. Pass `'hatch'` for a shaded shape.
Wait for the font before measuring text.

```ts
import { draw, strokeWidth } from '@xlonglink/core/drawing';

const font = `500 48px "${handwriting}"`;
await document.fonts.load(font, 'LongLink');
ctx.font = font;
ctx.fillStyle = chalk;
ctx.fillText('LongLink', 20, 60);
ctx.strokeStyle = amber;
ctx.translate(20, 75);
ctx.lineWidth = strokeWidth.outline;
ctx.stroke(new Path2D(draw(underline).outline));
```

Use `arrow`, `underline` and `hatch.path` as SVG path data or with `Path2D`.
See [assets](../../assets) for file names.

## React illustrations

With React 18 or 19, import the optional drawing components from `@xlonglink/core/react`.
`Sketch` applies a chalk texture to its children. Pass labels as `overlay` to keep them sharp.

```tsx
import { Sketch, Hatch, Stroke } from '@xlonglink/core/react';

<Sketch viewBox="0 0 200 100" aria-hidden="true">
    <Hatch d="M20 20h160v60H20z" />
    <Stroke color="amber" d="M40 50h120" />
</Sketch>
```

For CSS masks, use `--longlink-sketch-border`, `--longlink-command-border` or `--longlink-hatching` from the Brand stylesheet.
