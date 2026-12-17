---
title: Stack
section: Layouts
order: 11
---

Arrange items in a row or column. Set `gap` in spacing steps.

## Example

```jsx
function Example() {
  return (
    <Box width={320} maxWidth="100%">
      <Stack direction="horizontal" align="center" gap={3}>
        <Box background="outline">
          <Stack padding={3}>
            <Text>Label</Text>
          </Stack>
        </Box>
        <StackItem size="fill">
          <Box background="outline">
            <Stack padding={3}>
              <Text>Flexible content</Text>
            </Stack>
          </Box>
        </StackItem>
      </Stack>
    </Box>
  );
}
```

## Properties

### Stack

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `gap` | `number` | `3` |
| `padding` | `number` | `0` |
| `paddingInline` | `number` | - |
| `paddingBlock` | `number` | - |
| `background` | `"muted"` | - |
| `direction` | `"horizontal" \| "vertical"` | `"vertical"` |
| `justify` | `"start" \| "center" \| "end" \| "between" \| "around" \| "evenly"` | `"start"` |
| `align` | `"start" \| "center" \| "end" \| "stretch"` | `"stretch"` |
| `wrap` | `"nowrap" \| "wrap" \| "wrap-reverse"` | `"nowrap"` |

### StackItem

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `size` | `"fill" \| "static"` | `"static"` |
| `isScrollable` | `boolean` | `false` |
| `crossAlignSelf` | `"start" \| "center" \| "end" \| "stretch"` | - |
