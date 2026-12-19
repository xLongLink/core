<div align="center">

<img src="https://raw.githubusercontent.com/xLongLink/longlink/main/banner.png" alt="LongLink banner" />

<h1>LongLink Core</h1>

React components, drawing tools, and brand assets for LongLink applications and documentation.

[![Core build](https://github.com/xLongLink/core/actions/workflows/core.yml/badge.svg)](https://github.com/xLongLink/core/actions/workflows/core.yml)
[![npm version](https://img.shields.io/npm/v/@xlonglink/core)](https://www.npmjs.com/package/@xlonglink/core)

</div>

<br />

## What it does

- 🧩 **React components**: Build responsive layouts with [Stack](docs/src/components/stack.md) and [Grid](docs/src/components/grid.md), then add forms, tables, charts, and maps.
- 📚 **Documentation**: Render [Markdown and MDX](docs/src/docs/index.md) in React with search and page navigation.
- ✏️ **Drawing tools**: Create [sketches](docs/src/drawing/index.md) with SVG or Canvas, or compose [React illustrations](docs/src/drawing/react.md).
- 🎨 **Brand assets**: Use LongLink’s [colors and typography](docs/src/brand/index.md) and [logos](docs/src/brand/assets.md).

<br />

## Getting started

Install Core in a React 18 or 19 project:

```sh
npm install @xlonglink/core
```

Import the stylesheet once, then import the components you use:

```jsx
import '@xlonglink/core/styles.css';
import { Button, Stack } from '@xlonglink/core';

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

### Upgrade to 0.9

- Replace `views`, `layout`, `reui`, and `mapcn` imports with public components
  from `@xlonglink/core`. Direct imports such as `@xlonglink/core/ui/button`
  now use the same high-level API. Replace CSS overrides with composition.
- Import UI styles from `@xlonglink/core/styles.css`. Documentation sites use
  `@xlonglink/core/docs/styles.css` instead.
- Supply data and callbacks from your application. Core works without a router or query client.

Browse the [component examples](https://xlonglink.github.io/core/) or follow the [Vite setup](docs/src/docs/index.md) to add documentation to your app.

<br />

## Contribute to LongLink Core

Use Node.js 24 and npm. Run these commands from the repository root:

### Preview the documentation

```sh
npm --prefix core ci
npm --prefix core test
npm --prefix core run build
npm --prefix docs ci
make docs
```

Open <http://localhost:5173>. Edit the [landing page](docs/src/index.jsx) or the [guides](docs/src/).

The [React example](docs/) uses the local Core build. Run `npm --prefix core run build` after changing Core.
Run `npm --prefix docs run build` to generate the site in `docs/dist/`.

To use the example outside this repository, replace `file:../core` in `docs/package.json` with a released version or a local tarball path.
Run `npm install` in `docs/` to update the lockfile.

### Test a local package

From your application, set the path to the cloned repository and install a local build:

```sh
repo=/path/to/clone
archive=$(npm pack "$repo/core" --silent)
npm install "./$archive"
```

### Release

From a clean `main`, run the following for a patch release. Use `minor` or `major` for larger changes.

```sh
npm --prefix core version patch --no-git-tag-version
npm --prefix docs install --package-lock-only
tag="v$(node -p "require('./core/package.json').version")"
git add core/package.json core/package-lock.json docs/package-lock.json
git commit -m "Release $tag"
git tag "$tag"
git push --atomic origin main "$tag"
```

Pushing a `vX.Y.Z` tag triggers the Core workflow. It checks the package version, builds Core and the example,
publishes to npm through trusted publishing, and attaches the same archive to a GitHub release.

<br />

---

<div align="center">

[LongLink](https://github.com/xLongLink/longlink) &nbsp; - &nbsp; [Documentation](https://xlonglink.github.io/core/) &nbsp; - &nbsp; [Contact](mailto:info@longlink.dev)

</div>

---
