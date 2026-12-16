# LongLink Docs

Render Markdown and MDX inside a React 19.2 application. The host owns routing and page layout.

Install `@xlonglink/core`, `fumadocs-core`, `fumadocs-mdx` and `shiki`. Add `fumadocsMdx()` from `fumadocs-mdx/vite` before your React plugin.

Create `content/index.md` next to the route module:

```md
---
title: Getting started
order: 1
---

## Installation

Install the package.
```

Mount this route at `/docs/*`:

```tsx
import { Documentation, createPages, type DocumentModule } from '@xlonglink/core/docs';
import '@xlonglink/core/styles.css';

const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    base: './content',
    eager: true
});
const pages = createPages(files, '/docs');

export function Guide({ pathname }: { pathname: string }) {
    return <Documentation pages={pages} pathname={pathname} />;
}
```

Pass your router's current pathname. Serve the app at each page URL or prerender `pages.map(page => page.url)`.
Each file needs a `title`. Set `order` to control navigation. Use `components={{ Preview }}` to expose a React component to MDX.
The eager import includes all articles in the route bundle for local search.
