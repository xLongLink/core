---
title: Sankey
section: Charts
order: 15
---

Show how quantities flow between nodes. Each link specifies a source, target, and value.

## Example

```jsx
function Example() {
  const nodes = [{ name: 'Revenue' }, { name: 'Costs' }, { name: 'Profit' }];
  const links = [
    { source: 0, target: 1, value: 60 },
    { source: 0, target: 2, value: 40 },
  ];

  return (
    <Box height={280}>
      <Sankey nodes={nodes} links={links} tooltip aria-label="Revenue allocation" />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `nodes` | `readonly { name: string }[]` | - |
| `links` | `readonly { source: number; target: number; value: number }[]` | - |
| `tooltip` | `boolean` | `false` |
| `aria-label` | `string` | - |
