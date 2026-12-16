# LongLink Brand

Shared colors, Caveat handwriting, sketch paths, logos, wordmarks and loaders for web and video projects.

## Install locally

Build from the Core workspace with Node.js 24 and pnpm:

```sh
cd ~/Documents/core
pnpm install
pnpm --filter @xlonglink/brand pack
```

From the consuming project, install the resulting archive:

```sh
npm install ~/Documents/core/packages/brand/xlonglink-brand-0.0.0.tgz
```

For live development, run `npm install ~/Documents/core/packages/brand` instead. Rebuild after editing the source.

## Use the brand

Import the stylesheet once in a bundler such as Vite. It includes Caveat and the CSS variables.

```ts
import '@xlonglink/brand/styles.css';
import logo from '@xlonglink/brand/assets/longlink-logo-dark.svg';
import { amber, chalk, handwriting } from '@xlonglink/brand';
import { arrow, hatch, underline } from '@xlonglink/brand/ink';
```

```css
.annotation {
    color: var(--longlink-amber);
    font-family: var(--longlink-handwriting);
}
```

For Canvas, wait for the font before measuring text:

```ts
const font = `500 48px "${handwriting}"`;
await document.fonts.load(font, 'LongLink');
ctx.font = font;
ctx.fillStyle = chalk;
ctx.fillText('LongLink', 20, 60);
ctx.strokeStyle = amber;
ctx.translate(20, 75);
ctx.stroke(new Path2D(underline));
```

Use `arrow`, `underline` and `hatch.path` as SVG path data or with `Path2D`.
See [assets](assets) for file names.

## React illustrations

With React 18 or 19, import the optional drawing components from `@xlonglink/brand/react`.
`Sketch` applies a chalk texture to its children. Pass labels as `overlay` to keep them sharp.

```tsx
import { Sketch, Hatch, Stroke } from '@xlonglink/brand/react';

<Sketch viewBox="0 0 200 100" aria-hidden="true">
    <Hatch d="M20 20h160v60H20z" />
    <Stroke color="amber" d="M40 50h120" />
</Sketch>
```

For CSS masks, use `--longlink-sketch-border`, `--longlink-command-border` or `--longlink-hatching` from the Brand stylesheet.
