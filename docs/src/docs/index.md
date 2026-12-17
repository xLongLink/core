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

Add the Fumadocs MDX plugin to `vite.config.js`. If you use a React plugin, place it after Fumadocs.

```js
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default {
    plugins: [
        fumadocsMdx({
            globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
        })
    ]
};
```

`addLanguageClass` lets Core recognize [Mermaid charts](/charts/mermaid) in code blocks.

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
import '@xlonglink/core/styles.css';

const files = import.meta.glob('./**/*.{md,mdx}', { base: './src', eager: true });
const pages = createPages(files, import.meta.env.BASE_URL);

createRoot(document.getElementById('root')).render(
    <Documentation pages={pages} pathname={location.pathname} />
);
```

At `/`, the reader displays `src/index.md`. For a custom landing page, see [the JSX example](https://github.com/xLongLink/core/blob/main/docs/src/index.jsx).
Configure your host to serve `index.html` for page URLs such as `/brand`.
