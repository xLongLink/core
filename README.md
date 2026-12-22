<div align="center">

<img src="https://raw.githubusercontent.com/xLongLink/longlink/main/banner.png" alt="LongLink banner" />

<h1>LongLink Core</h1>

React components, drawing tools, and brand assets for LongLink applications and documentation.

[![Core build](https://github.com/xLongLink/core/actions/workflows/core.yml/badge.svg)](https://github.com/xLongLink/core/actions/workflows/core.yml)
[![npm version](https://img.shields.io/npm/v/@xlonglink/core)](https://www.npmjs.com/package/@xlonglink/core)

</div>

> [!IMPORTANT]
> LongLink Core is for use only in the [LongLink repository](https://github.com/xLongLink/longlink).

## Design philosophy

**Your application describes what to display. Core decides how to display it.**

Core aims to give you **one clear way to perform each task**. Similar components
share prop names. For example, `Select` and `Combobox` both use `options`,
`value`, and `onChange`. Choose `Combobox` when users need to search.

Compose existing components and adjust their defaults through props. Core handles
styling, responsive layouts, keyboard navigation, and focus. Pass data and
callbacks through props. Keep route definitions, permissions, and business rules in your app.

| Import from | Use it for |
| --- | --- |
| `@xlonglink/core/ui` | Controls and layout components such as `Button`, [Stack](docs/src/components/stack.mdx), and [Grid](docs/src/components/grid.mdx) |
| `@xlonglink/core/layouts` | Page layouts such as [Dashboard](docs/src/layouts/dashboard.mdx) and [Documentation](docs/src/layouts/documentation.mdx) |
| `@xlonglink/core/brand` | [Logos](docs/src/brand/assets.mdx) and [brand colors](docs/src/brand/index.mdx) |
| `@xlonglink/core/hooks` | Shared UI behavior such as `useConfirm`, `useSidebar`, and `useTable` |
| `@xlonglink/core/router` | Optional [React Router integration](docs/src/docs/index.mdx#connect-react-router) for links and page navigation |
| `@xlonglink/core/markdown` | [Markdown and MDX preset](docs/src/docs/index.mdx#markdown-and-mdx-in-an-existing-bun-app) for GitHub Flavored Markdown, tabs, heading IDs, and syntax highlighting |

For [sketches](docs/src/drawing/index.mdx) and [React illustrations](docs/src/drawing/react.mdx), use `@xlonglink/core/brand/drawing`.

<br />

## Create a documentation site

```sh
bunx @xlonglink/core init my-docs
```

The command creates a project and installs its dependencies. Use a new or empty directory.
Run `bun run --cwd my-docs dev` to preview the site. Add `.md`, `.mdx` or `.jsx` pages under `my-docs/src/`.

<br />

## Contribute to LongLink Core

With Bun 1.5.0 installed, run this from the repository root:

```sh
make docs
```

Open the URL printed in the terminal to preview changes to [docs/src](docs/src/).
Restart `make docs` after changing Core.

### Release

From an up-to-date `main`, push a new `vX.Y.Z` tag. For example:

```sh
git tag v0.9.4
git push origin v0.9.4
```

The Git tag determines the npm package version. No manual version bump is required.
Bun 1.5 does not generate npm provenance statements.

<br />

---

<div align="center">

[LongLink](https://github.com/xLongLink/longlink) &nbsp; - &nbsp; [Documentation](https://xlonglink.github.io/core/) &nbsp; - &nbsp; [Contact](mailto:info@longlink.dev)

</div>

---
