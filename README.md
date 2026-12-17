# LongLink Core

```sh
npm install @xlonglink/core
```

| Import | Purpose |
| --- | --- |
| [`@xlonglink/core/brand`](docs/src/brand/index.md) | Colors and typography |
| `@xlonglink/core/drawing` | Hand-drawn SVG and Canvas paths |
| `@xlonglink/core/react` | React illustrations |
| [`@xlonglink/core/docs`](docs/src/docs/index.md) | Embeddable React documentation |
| `@xlonglink/core/vite` | Markdown, MDX and static guide routes |
| `@xlonglink/core/brand/styles.css` | Brand styles |
| `@xlonglink/core/docs/styles.css` | Documentation styles, including brand styles |

## Develop

Use Node.js 24 and npm.

```sh
npm --prefix core ci
npm --prefix core run build
npm --prefix docs ci
make docs
```

Open http://localhost:5173. Edit the landing page in `docs/src/index.jsx` and the Markdown or MDX guides in `docs/src/`.

The [React example](docs/) uses the local Core build. Run `npm --prefix core run build` after changing Core.
Run `npm --prefix docs run build` to generate the site in `docs/dist/`.

To use the example outside this repository, replace `file:../core` in `docs/package.json` with a released version or a local tarball path.
Run `npm install` in `docs/` to update the lockfile.

## Install locally

Run `npm pack` in `core/`. Install the resulting archive in your application:

```sh
npm install /path/to/core/xlonglink-core-0.3.0.tgz
```

## Release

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
