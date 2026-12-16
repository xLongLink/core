# LongLink Core

```sh
npm install @xlonglink/core
```

| Import | Purpose |
| --- | --- |
| [`@xlonglink/core/brand`](src/brand) | Colors and typography |
| `@xlonglink/core/drawing` | Hand-drawn SVG and Canvas paths |
| `@xlonglink/core/react` | React illustrations |
| `@xlonglink/core/icons` | Hand-drawn Lucide icons for React |
| [`@xlonglink/core/docs`](src/docs) | Embeddable React documentation |
| `@xlonglink/core/styles.css` | Docs and Brand styles |

## Develop

Use Node.js 24 and npm.

```sh
npm ci
npm run build
npm --prefix docs ci
make docs
```

The [React example](docs/README.md) links to the local build. Edit pages in `docs/content`.
Run `npm run build` after changing Core. Run `npm --prefix docs run build` to build the example.

## Install locally

Run `npm pack` at the repository root. Install the resulting archive in your application:

```sh
npm install /path/to/xlonglink-core-0.1.0.tgz
```

## Release

Run `npm version patch --no-git-tag-version` for a patch release. Use `minor` or `major` for larger changes.
Run `npm --prefix docs install --package-lock-only` and commit the version and both lockfiles.

Run the Core workflow manually from `main` to publish the verified archive with npm trusted publishing.
