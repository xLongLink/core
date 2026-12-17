---
title: FileType
section: Display
order: 13
---

Show an icon for a file extension or file type.

## Example

```jsx
function Example() {
  return (
    <Stack direction="horizontal" wrap="wrap" align="center" justify="center" gap={4}>
      <FileType type="pdf" />
      <FileType type="docx" variant="solid" />
      <FileType type="xlsx" variant="light" />
      <FileType type="zip" variant="mono" />
      <FileType type="image" />
      <FileType type="folder" />
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `type` | `string` | - |
| `variant` | `"outline" \| "solid" \| "light" \| "mono"` | `"outline"` |
| `size` | `"mini" \| "xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `label` | `ReactNode` | - |
| `glyph` | `boolean` | - |
| `icon` | `ReactNode` | - |
