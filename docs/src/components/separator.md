---
title: Separator
section: Display
order: 13
---

Separate sections horizontally or items vertically.

## Example

```jsx
/** Separates sections horizontally and details vertically. */
export default function OrderSummary() {
  return (
    <Box width={240} maxWidth="100%">
      <Stack gap={2}>
        <Text>Order summary</Text>
        <Separator />
        <Stack direction="horizontal" align="center" gap={2}>
          <Text>8 items</Text>
          <Separator orientation="vertical" />
          <Text>Paid</Text>
        </Stack>
      </Stack>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `aria-* / data-*` | `native element props` | - |
