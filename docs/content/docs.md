---
title: Docs
section: Modules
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

export default { plugins: [fumadocsMdx(), react()] };
```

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
import '@xlonglink/core/styles.css';

const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    eager: true,
    base: './content'
});

createRoot(document.getElementById('root')!).render(
    <Documentation pages={createPages(files, '/')} pathname={location.pathname} />
);
```

## Sidebar navigation

Set `section` to group pages in the sidebar. Pages without a section appear under **Guide**.
Use `order` to sort pages, with lower numbers first.
For example, add this to `src/content/brand.md`:

```yaml
---
title: Brand
section: Modules
icon: palette
order: 2
---
```

Pages without an `icon` use the book icon. Pages without an `order` appear last, sorted by URL.

Configure your host to serve `index.html` for page URLs such as `/brand`.
