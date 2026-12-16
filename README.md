# LongLink Core

| Package | Purpose |
| --- | --- |
| [@xlonglink/brand](packages/brand) | Colors, fonts, sketch paths and assets |
| [@xlonglink/docs](packages/docs) | Embeddable React documentation |

## Develop

Use Node.js 24 and pnpm 12.29.0.

```sh
pnpm install
make docs
```

The site in `apps/docs` documents `@xlonglink/brand` and `@xlonglink/docs`.
Edit pages in `apps/docs/content`. Restart `make docs` after changing package source.
Run `pnpm build` to type-check and build both packages and the site.

During development, **Edit this page** opens the source in your editor.
For production, set `VITE_DOCS_EDIT_URL` to the repository edit URL ending in `/apps/docs/content/`.

## Install locally

Pack both packages from the workspace root:

```sh
pnpm --filter './packages/*' pack --pack-destination .
```

From a React application, install both archives together. Match the versions in the filenames.

```sh
npm install ~/Documents/core/xlonglink-{brand,docs}-0.0.0.tgz
```

## Release

Run `pnpm changeset` to record changes. Run `pnpm changeset version` and `pnpm install` to update versions and the lockfile. Commit the changes.

Publish Brand before the first Docs release. Use an npm account with access to `@xlonglink`.

```sh
npm login
pnpm --filter @xlonglink/brand publish --dry-run
pnpm --filter @xlonglink/brand publish
pnpm --filter @xlonglink/docs publish
```

`pnpm release` builds the workspace and publishes all unreleased versions. The GitHub workflow also supports manual single-package releases from `main` with npm trusted publishing.
