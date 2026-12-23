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

## Theme

[Theme tokens](core/src/brand/styles.css) follow the system color scheme by default.
Set `data-theme="light"` or `data-theme="dark"` on a container to override it.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `#F8F8F8` | `#000000` | Page and sidebar |
| `--dashboard` | `#FFFFFF` | `#202020` | Dashboard canvas and toolbar |
| `--card` | `#FFFFFF` | `#252525` | Cards, tables and popovers |
| `--foreground` | `#171717` | `#EFEFEF` | Main text |
| `--muted` | `#F5F5F5` | `#2B2B2B` | Table headers and secondary surfaces |
| `--muted-foreground` | `#606060` | `#B4B4B4` | Secondary text and focus borders |
| `--border` | `#E5E5E5` | `#3C3C3C` | Dividers |
| `--input` | `#858585` | `#808080` | Control borders |
| `--checkbox-border` | `#767676` | `#999999` | Unchecked boxes |
| `--input-fill` | `#DDDDDD` | `#333333` | Control fill before opacity |
| `--row-hover` | `#EEEEEE` | `#333333` | Hovered rows |
| `--row-selected` | `#FFF2DC` | `#40321E` | Selected rows and current grid page |
| `--sidebar-accent` | `#EEEEEE` | `#151515` | Sidebar hover |
| `--sidebar-active` | `#E2E2E2` | `#242424` | Current sidebar item |
| `--primary` | `#A65D00` | `#FFB020` | Primary actions, active icons and tab underline |
| `--primary-foreground` | `#FFFFFF` | `#0A0A0A` | Primary action text |
| `--destructive` | `#58413E` | `#DCC0BC` | Destructive actions |
| `--success` | `#374C36` | `#B4CDB2` | Success |
| `--warning` | `#524622` | `#D7C59C` | Warning |
| `--info` | `#0064E0` | `#0064E0` | Information accent |
| `--badge-warning` | `#FFF2D5` | `#382C16` | Warning badge |
| `--badge-warning-foreground` | `#764500` | `#F5C76B` | Warning badge text |
| `--badge-info` | `#E0F4F7` | `#1C3035` | Information badge |
| `--badge-info-foreground` | `#155363` | `#80D4DF` | Information badge text |
| `--badge-success` | `#E2F6E9` | `#193225` | Success badge |
| `--badge-success-foreground` | `#195534` | `#86D9A6` | Success badge text |
| `--chart-1` | `#A65D00` | `#FFB020` | First series (primary) |
| `--chart-2` | `#0F766E` | `#5CC8B0` | Second series |
| `--chart-3` | `#7C3AED` | `#A78BFA` | Third series |
| `--chart-4` | `#2563EB` | `#60A5FA` | Fourth series |
| `--chart-5` | `#BE185D` | `#F472B6` | Fifth series |

When changing tokens, update this table and check the [orders dashboard](docs/src/layouts/orders.jsx)
in both themes. Aim for at least **4.5:1** contrast for normal text and **3:1**
for essential control boundaries and focus indicators. Check the rendered colors after opacity.

## Spacing

Use `gap` between siblings and `padding` inside a container. The parent owns the gap.
`Stack` and `Grid` default to `gap={3}`. Their spacing props and `Box` padding use
[multiples of `--spacing`](core/src/lib/spacing.ts), which defaults to `0.25rem`.

| Units | At a 16px root | Starting point in Core |
| --- | --- | --- |
| `0`–`1` | 0–4px | Label and value, title and subtitle |
| `2` | 8px | Related actions or badges |
| `3` | 12px | Repeated rows or an icon beside a label |
| `4` | 16px | Card content, page gutters or adjacent cards |
| `6` | 24px | Distinct sections or the gap before a side panel |

For example, the [company detail view](docs/src/layouts/orders.jsx) uses `gap={1}` between
the name and subtitle, `gap={4}` between the icon and text, and `gap={6}` between sections.
These are starting points. Check the grouping with wrapped text and a narrow container.

`Stack` with `container` already supplies responsive padding. Use `paddingInline` or
`paddingBlock` to adjust one axis. `Box` dimensions use CSS sizes: `width={16}` sets
16px, while `padding={4}` uses four spacing units.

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
