---
title: Progress
section: Display
order: 13
---

Show how much of a task is complete. Use `null` when progress is unknown.

## Example

```jsx
function Example() {
  return (
    <Box width="100%" maxWidth="24rem">
      <Progress
        value={60}
        label="Uploading files"
        valueText={<span><strong>60</strong> / 100 files</span>}
      />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `ReactNode` | - |
| `showValue` | `boolean` | `false` |
| `valueText` | `ReactNode` | - |
| `value` | `number \| null` | - |
| `max` | `number` | `100` |
| `min` | `number` | `0` |
| `locale` | `Intl.LocalesArgument` | - |
| `getAriaValueText` | `(formattedValue: string, value: number \| null) => string` | - |
