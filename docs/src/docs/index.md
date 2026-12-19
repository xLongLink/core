---
title: React setup
icon: file
order: 2
updated: '2026-12-17'
---

In a Vite project with React 19.2, install Core and the Markdown tools:

```sh
npm install @xlonglink/core
npm install -D fumadocs-core fumadocs-mdx shiki
```

## Configure Vite

Add `fumadocsMdx()` to `vite.config.js` before any React plugin.

```js
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default {
    plugins: [fumadocsMdx({ globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } } })]
};
```

The plugin configures Fumadocs to preserve code languages so Core can recognize [Mermaid charts](/charts/mermaid).

## Write Markdown

Create `src/index.md`. The title becomes the page heading.

```md
---
title: My guide
order: 1
---

## Installation

Install the package.
```

## Embed in React

Create `main.jsx` beside `index.html`. In `index.html`, point the module script at `/main.jsx` and provide a `<div id="root"></div>` mount point.

```jsx
import { createRoot } from 'react-dom/client';
import { createPages, Documentation } from '@xlonglink/core/docs';
import '@xlonglink/core/docs/styles.css';

const files = import.meta.glob('./**/*.{md,mdx}', { base: './src', eager: true });
const pages = createPages(files, import.meta.env.BASE_URL);

createRoot(document.getElementById('root')).render(
    <Documentation pages={pages} pathname={location.pathname} />
);
```

At `/`, the reader displays `src/index.md`. For a custom landing page, see [the JSX example](https://github.com/xLongLink/core/blob/main/docs/src/index.jsx).

## Theme

The stylesheet sets global LongLink defaults for `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--card` and `--primary`. Override these variables in your app’s CSS. Use `color-scheme` or the `.dark` class for dark mode.

Pass your theme switcher to `headerActions` on `Documentation` or `DocsLayout`. Set `--primary` on `.documentation` to change the accent only in the docs.

## Static hosting

Run `vite build` and deploy `dist/`. For each imported guide under `src/`, the plugin copies the application shell to both URL forms.
For example, `src/brand/index.md` generates `brand.html` and `brand/index.html`. React renders the guide in the browser.
Set Vite’s `base` to the deployment path if the site lives under a subdirectory.
