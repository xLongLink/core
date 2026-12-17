---
title: Heading
section: Display
order: 13
---

Set the heading level to match the document structure.

## Example

```jsx
function Example() {
  return (
    <Stack gap={2} align="center">
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Heading level={4}>Heading 4</Heading>
      <Heading level={5}>Heading 5</Heading>
      <Heading level={6}>Heading 6</Heading>
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` |
| `size` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `align` | `"start" \| "center" \| "end"` | - |
| `trim` | `boolean` | - |
