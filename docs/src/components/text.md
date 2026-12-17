---
title: Text
section: Display
order: 13
---

Set the size, tone, alignment, and truncation of text.

## Example

```jsx
function Example() {
  return (
    <Text as="p" size="sm" tone="muted">
      Normal <b>bold</b> and <i>italic</i>
    </Text>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `as` | `"span" \| "p"` | `"span"` |
| `children` | `ReactNode` | - |
| `size` | `"xs" \| "sm" \| "base" \| "lg" \| "xl" \| "2xl"` | - |
| `weight` | `"normal" \| "medium" \| "semibold" \| "bold"` | - |
| `tone` | `"default" \| "muted" \| "destructive"` | - |
| `align` | `"start" \| "center" \| "end"` | - |
| `tabularNums` | `boolean` | - |
| `maxLines` | `number` | `0` |
