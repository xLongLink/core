---
title: Docs
section: '@xlonglink/docs'
icon: file
order: 3
updated: '2026-12-16'
---

## Configure Vite

Add the Fumadocs MDX plugin before your React plugin.

```ts
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default { plugins: [fumadocsMdx()] };
```

## Write Markdown

Create `content/index.md` with a title. The title becomes the page heading. Use second-level headings for sections.

```md
---
title: My guide
order: 1
---

## Installation

Install the package.
```

## Embed in React

Mount this component at `/docs/*`. Pass the current pathname from your router.

```tsx
import { Documentation, createPages, type DocumentModule } from '@xlonglink/docs';
import '@xlonglink/docs/styles.css';

const pages = createPages(import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    eager: true,
    base: './content'
}));

export function Guide({ pathname }: { pathname: string }) {
    return <Documentation pages={pages} pathname={pathname} />;
}
```

## Sidebar navigation

Set `section` to group pages in the sidebar. Pages without a section appear under **Guide**.
Use `order` to sort pages, with lower numbers first.
For example, add this to `content/brand.mdx`:

```yaml
---
title: Brand
section: '@xlonglink/brand'
icon: palette
order: 2
---
```

Pages without an `icon` use the book icon. Pages without an `order` appear last, sorted by URL.

## MDX components

Register a React component by name to use it in an `.mdx` file.
This site registers `Palette` to display the [brand colors](/brand#colors).

```tsx
<Documentation pages={pages} pathname={pathname} components={{ Palette }} />
```

Place the component directly below a Markdown heading:

```mdx
## Colors

<Palette />
```

## Mermaid diagrams

In a `.md` or `.mdx` file, use a fenced code block with the language `mermaid`.

````markdown
```mermaid
flowchart LR
    draft[Draft] --> preview[Preview]
    preview --> publish[Publish]
```
````

Open the [Mermaid examples](/diagrams) and expand **Mermaid source** below either diagram.
