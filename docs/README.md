# Docs example

A React and Vite example using the local build of `@xlonglink/core`.

## Getting started

Run `npm ci` and `npm run build` at the repository root. Then run these commands in `docs/`:

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Edit Markdown and MDX pages in `content/`.

To use the example outside this repository, replace `file:..` with a released Core version or a local tarball path. Run `npm install` to update the lockfile.

## Build

```sh
npm run build
```

The static site is generated in `dist/`.
