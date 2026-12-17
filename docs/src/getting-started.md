---
title: Getting started
order: 1
updated: '2026-12-16'
---

[Docs](/docs) renders Markdown and MDX in React. It includes search and page navigation. It inherits your app’s theme.

```sh
npm install @xlonglink/core
```

Follow the [React setup](/docs) to render your first page.

Use [brand colors](/brand), [logos](/brand/assets) and [drawing tools](/drawing) from the same package.

## Components

Import Core’s stylesheet once, then import the components you use.

```jsx
import '@xlonglink/core/ui/styles.css';
import { Stack } from '@xlonglink/core/layout/stack';
import { Button } from '@xlonglink/core/ui/button';

export function Actions() {
  return (
    <Stack direction="horizontal" gap={2}>
      <Button type="submit">Save</Button>
      <Button type="reset" variant="outline">Reset</Button>
    </Stack>
  );
}
```
