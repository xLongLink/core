---
title: Sidebar navigation
icon: folder
order: 3
---

Each top-level folder creates a sidebar section. Files at the root appear under **Guide**.

| File | Section | URL |
| --- | --- | --- |
| `getting-started.md` | Guide | `/getting-started` |
| `brand/index.md` | Brand | `/brand` |
| `brand/assets.md` | Brand | `/brand/assets` |

Set `section` in frontmatter to override the folder name. For example, to show `brand/assets.md` under **Resources**:

```yaml
---
title: Assets
section: Resources
icon: folder
order: 5
---
```

The first page in each section sets its position. Lower `order` values come first.
Pages without `order` appear last within their section, sorted by URL.

Choose an [icon for each page](/icons/sidebar).
