---
title: Grid
section: Layouts
order: 11
---

Set the number of columns for each screen size. Use `GridItem` to span columns.

## Example

```jsx
function Example() {
  return (
    <Box width={320} maxWidth="100%">
      <Grid columns={2} gap={3}>
        <Box background="outline" padding={3} center>
          <Text>First column</Text>
        </Box>
        <Box background="outline" padding={3} center>
          <Text>Second column</Text>
        </Box>
        <GridItem columns="full">
          <Box background="outline" padding={3} center>
            <Text>Full-width content</Text>
          </Box>
        </GridItem>
      </Grid>
    </Box>
  );
}
```

## Properties

### Grid

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `columns` | `number \| { base?: number; sm?: number; md?: number; lg?: number; xl?: number }` | - |
| `gap` | `number` | `3` |
| `padding` | `number` | - |
| `paddingInline` | `number` | - |
| `paddingBlock` | `number` | - |
| `align` | `"start" \| "center" \| "end" \| "stretch"` | `"stretch"` |
| `justify` | `"start" \| "center" \| "end" \| "stretch"` | `"stretch"` |

### GridItem

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `columns` | `number \| "full"` | - |
