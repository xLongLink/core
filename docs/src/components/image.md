---
title: Image
section: Display
order: 13
---

Show an image and provide alternative text for its content.

## Example

```jsx
function Example() {
  return (
    <Box width="80%">
      <Image src="/assets/skyline.jpg" alt="Skyline office towers" ratio={16 / 9} />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `src` | `string \| Blob` | - |
| `alt` | `string` | - |
| `ratio` | `number` | - |
