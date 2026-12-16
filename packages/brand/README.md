# LongLink Brand

Shared colors, Caveat handwriting, sketch paths, logos, wordmarks and loaders for web and video projects.

## Install locally

Build from the Core workspace with Node.js 24 and pnpm:

```sh
cd ~/Documents/core
pnpm install
pnpm --filter @longlink/brand pack
```

From the consuming project, install the resulting archive:

```sh
npm install ~/Documents/core/packages/brand/longlink-brand-0.1.0.tgz
```

For live development, run `npm install ~/Documents/core/packages/brand` instead. Rebuild after editing the source.

The video workspace already names its private motion package `@longlink/brand`. Rename it and update its imports before installing this package there.

## Use the brand

Import the stylesheet once in a bundler such as Vite. It includes Caveat and the CSS variables.

```ts
import '@longlink/brand/styles.css';
import logo from '@longlink/brand/assets/longlink-logo-dark.svg';
import { amber, chalk, handwriting } from '@longlink/brand';
import { arrow, hatch, underline } from '@longlink/brand/ink';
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
