<div align="center">

<img src="https://raw.githubusercontent.com/xLongLink/longlink/main/banner.png" alt="LongLink banner" />

<h1>LongLink Core</h1>

React components, drawing tools, and brand assets for LongLink applications and documentation.

[![Core build](https://github.com/xLongLink/core/actions/workflows/core.yml/badge.svg)](https://github.com/xLongLink/core/actions/workflows/core.yml)
[![npm version](https://img.shields.io/npm/v/@xlonglink/core)](https://www.npmjs.com/package/@xlonglink/core)

</div>

<br />

## What it does

- 🧩 **React components**: Build responsive layouts with [Stack](docs/src/components/stack.mdx) and [Grid](docs/src/components/grid.mdx), then add forms, tables, charts, and maps.
- 📚 **Documentation**: Share a [React layout](docs/src/docs/index.mdx) across JSX, Markdown and MDX pages.
- ✏️ **Drawing tools**: Create [sketches](docs/src/drawing/index.mdx) with SVG or Canvas, or compose [React illustrations](docs/src/drawing/react.mdx).
- 🎨 **Brand assets**: Use LongLink’s [colors and typography](docs/src/brand/index.mdx) and [logos](docs/src/brand/assets.mdx).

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

export function FormActions() {
  return (
    <Stack direction="horizontal" gap={2}>
      <Button type="submit">Save</Button>
      <Button type="reset" variant="outline">Reset</Button>
    </Stack>
  );
}
```

Core owns styling and interaction defaults. Use layout components for spacing
and alignment. Connect your data and event handlers through props.
To [apply a shadcn theme](docs/src/getting-started.mdx#apply-a-shadcn-theme),
define its `:root` and `.dark` variables after the Core stylesheet.

### Upgrade to 0.9

- Replace `views`, `layout`, `reui`, and `mapcn` imports with public components
  from `@xlonglink/core/ui`. Direct imports such as `@xlonglink/core/ui/button`
  now use the same high-level API. Replace CSS overrides with composition.
- Move root imports to `@xlonglink/core/ui` for components and `@xlonglink/core/hooks`
  for `useConfirm`, `useTable`, `dataGridFeatures`, and related types.
- Replace `@xlonglink/core/react` with `@xlonglink/core/brand` for `Logo`, `Loader`,
  and `Wordmark`. Import drawing components and utilities from `@xlonglink/core/brand/drawing`.
- Import `useSidebar` from `@xlonglink/core/hooks`. `useTable` now defaults to `dataGridFeatures`.
- Import UI styles from `@xlonglink/core/styles.css`. Documentation sites use
  `@xlonglink/core/docs/styles.css` instead.
- Supply data and callbacks from your application. Core works without a router or query client.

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
