---
title: Box
section: Layouts
order: 11
---

Set the size, background, padding, and overflow of a container.

## Example

```jsx
function Example() {
  return (
    <Box width={320} maxWidth="100%">
      <Grid columns={2} gap={3}>
        <Box height={96} center background="none">
          <Text>none</Text>
        </Box>
        <Box height={96} center background="primary">
          <Text>primary</Text>
        </Box>
        <Box height={96} center background="secondary">
          <Text>secondary</Text>
        </Box>
        <Box height={96} center background="outline">
          <Text>outline</Text>
        </Box>
      </Grid>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `width` | `string \| number` | - |
| `height` | `string \| number` | - |
| `minWidth` | `string \| number` | - |
| `maxWidth` | `string \| number` | - |
| `minHeight` | `string \| number` | - |
| `maxHeight` | `string \| number` | - |
| `padding` | `number` | - |
| `paddingInline` | `number` | - |
| `paddingBlock` | `number` | - |
| `align` | `"start" \| "center" \| "end" \| "stretch"` | - |
| `justify` | `"start" \| "center" \| "end" \| "between" \| "around" \| "evenly"` | - |
| `overflow` | `"visible" \| "hidden" \| "auto" \| "scroll"` | - |
| `center` | `boolean` | `false` |
| `background` | `"none" \| "muted" \| "primary" \| "secondary" \| "outline"` | `"none"` |
