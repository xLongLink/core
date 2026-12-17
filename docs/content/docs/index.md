---
title: React setup
icon: file
order: 2
updated: '2026-12-16'
---

In a Vite project with React 19.2, install Core and the Markdown tools:

```sh
npm install @xlonglink/core
npm install -D fumadocs-core fumadocs-mdx shiki
```

## Configure Vite

Add the Fumadocs MDX plugin before your React plugin in `vite.config.ts`.

```ts
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import react from '@vitejs/plugin-react';

export default {
    plugins: [
        fumadocsMdx({
            globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
        }),
        react()
    ]
};
```

`addLanguageClass` lets Core recognize [Mermaid charts](/charts/mermaid) in code blocks.

## Write Markdown

Create `src/content/index.md`. The title becomes the page heading.

```md
---
title: My guide
order: 1
---

## Installation

Install the package.
```

## Embed in React

In `src/main.tsx`, load the pages and render the reader at `/`.

```tsx
import { createRoot } from 'react-dom/client';
import { Documentation, createPages, type DocumentModule } from '@xlonglink/core/docs';
import '@xlonglink/core/docs/styles.css';

const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    eager: true,
    base: './content'
});

createRoot(document.getElementById('root')!).render(
    <Documentation pages={createPages(files, '/')} pathname={location.pathname} />
);
```

Configure your host to serve `index.html` for page URLs such as `/brand`.
