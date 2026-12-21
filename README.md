<div align="center">

<img src="https://raw.githubusercontent.com/xLongLink/longlink/main/banner.png" alt="LongLink banner" />

<h1>LongLink Core</h1>

React components, drawing tools, and brand assets for LongLink applications and documentation.

[![Core build](https://github.com/xLongLink/core/actions/workflows/core.yml/badge.svg)](https://github.com/xLongLink/core/actions/workflows/core.yml)
[![npm version](https://img.shields.io/npm/v/@xlonglink/core)](https://www.npmjs.com/package/@xlonglink/core)

</div>

<br />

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

## Getting started

Install Core in a React 19 project:

```sh
bun add @xlonglink/core
```

Import the stylesheet once, then import the components you use:

```jsx
import '@xlonglink/core/styles.css';
import { Button, Stack } from '@xlonglink/core/ui';

export function FormActions({ onSave, onCancel }) {
  return (
    <Stack direction="horizontal" gap={2}>
      <Button onClick={onSave}>Save</Button>
      <Button variant="outline" onClick={onCancel}>Cancel</Button>
    </Stack>
  );
}
```

`Stack` spaces the buttons. The application decides what Save and Cancel do.

To [apply a shadcn theme](docs/src/getting-started.mdx#apply-a-shadcn-theme),
define its `:root` and `.dark` variables after the Core stylesheet.

### Upgrade to 0.10

- Pass `items` to `Menu`. Give each panel a unique `value` matching its previous
  URL fragment. Replace sections with `{ type: 'group', label, items }` and
  subsections with `{ type: 'submenu', label, items }`. Use flat items for an
  untitled list. See the [Menu example](docs/src/components/menu.mdx).
- Omit `type` for `Dropdown` actions. Use `type: 'link'` with `href` for navigation.
- Replace `<Box center>` with `<Box align="center" justify="center">`.
- Give `Link` an `href`. For callback-only actions, use `<Button variant="link">`.

### Upgrade to 0.9

- Replace `views`, `layout`, `reui`, and `mapcn` imports with public components
  from `@xlonglink/core/ui`. Direct imports such as `@xlonglink/core/ui/button`
  now use the same high-level API. Replace CSS overrides with composition.
- Move root imports to `@xlonglink/core/ui` for components and `@xlonglink/core/hooks`
  for `useConfirm`, `useTable`, `dataGridFeatures`, and related types.
- Replace `@xlonglink/core/react` with `@xlonglink/core/brand` for `Logo`, `Loader`,
  and `Wordmark`. Import drawing components and utilities from `@xlonglink/core/brand/drawing`.
- Import `useSidebar` from `@xlonglink/core/hooks`. `useTable` now defaults to `dataGridFeatures`.
- Import `@xlonglink/core/styles.css` once. It includes the documentation styles.

Browse the [component examples](https://xlonglink.github.io/core/) or follow the [React setup](docs/src/docs/index.mdx) to add documentation to your app.

## Create a documentation site

```sh
bunx @xlonglink/core init my-docs
```

The command creates a project and installs its dependencies. Use a new or empty directory.
Run `bun run --cwd my-docs dev` to preview the site. Add `.md`, `.mdx` or `.jsx` pages under `my-docs/src/`.

<br />

## Contribute to LongLink Core

Use Bun 1.5.0 for Core and the documentation. Run these commands from the repository root:

### Preview the documentation

```sh
bun install --cwd core --frozen-lockfile
bun run --cwd core lint
bun run --cwd core test
bun run --cwd core build
bun install --cwd docs --frozen-lockfile
bun run --cwd docs dev
```

Open the URL printed in the terminal. Edit the [landing page](docs/src/index.jsx) or the [guides](docs/src/).

The [React example](docs/) uses the local Core build. Run `bun run --cwd core build` after changing Core.
Run `bun run --cwd docs build` to generate `docs/dist/` for GitHub Pages at `/core/`.

To test the initializer with the local Core build, run `bun core/bin/core.js init my-docs`.

### Test a local package

From your application, set the path to the cloned repository and install a local build:

```sh
repo=/path/to/clone
bun pm --cwd "$repo/core" pack --filename "$PWD/core.tgz"
bun add ./core.tgz
```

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
