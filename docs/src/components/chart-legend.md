---
title: ChartLegend
section: Charts
order: 15
---

Place a chart legend in a card footer or next to a chart.

## Example

```jsx
function Example() {
  return (
    <ChartLegend
      data={[
        { status: 'Queued', count: 18 },
        { status: 'Processing', count: 7 },
        { status: 'Complete', count: 42 },
      ]}
      nameKey="status"
      valueKey="count"
      orientation="vertical"
    />
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `series` | `readonly { key: string; label?: string }[]` | - |
| `data` | `readonly Row[]` | - |
| `nameKey` | `keyof Row` | - |
| `valueKey` | `numeric keyof Row` | - |
| `formatValue` | `(value: number) => ReactNode` | - |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
