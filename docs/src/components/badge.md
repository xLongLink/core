---
title: Badge
section: Display
order: 13
---

Show a count or status next to an item.

## Example

```jsx
function Example() {
  return (
    <Stack direction="horizontal" wrap="wrap" align="center" justify="center" gap={2}>
      <Badge variant="primary">primary</Badge>
      <Badge variant="secondary">secondary</Badge>
      <Badge variant="destructive">destructive</Badge>
      <Badge variant="outline">outline</Badge>
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `radius` | `"sm" \| "full"` | `"sm"` |
| `variant` | `"primary" \| "secondary" \| "destructive" \| "outline"` | `"primary"` |
| `render` | `ReactElement \| ((props) => ReactElement)` | - |
