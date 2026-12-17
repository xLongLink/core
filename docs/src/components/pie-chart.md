---
title: PieChart
section: Charts
order: 15
---

Show each value as a share of the total. Use nonnegative values.

## Example

```jsx
function Example() {
  const data = [
    { month: 'Jan', requests: 120, responses: 90 },
    { month: 'Feb', requests: 180, responses: 140 },
    { month: 'Mar', requests: 150, responses: 130 },
    { month: 'Apr', requests: 240, responses: 190 },
    { month: 'May', requests: 210, responses: 170 },
  ];

  return (
    <Box width="100%">
      <Card footer={<ChartLegend data={data} nameKey="month" />}>
        <Box height={280}>
          <PieChart data={data} nameKey="month" valueKey="requests" tooltip aria-label="Monthly requests" legend={false} />
        </Box>
      </Card>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `center` | `ReactNode` | - |
| `data` | `readonly Row[]` | - |
| `nameKey` | `keyof Row` | - |
| `valueKey` | `numeric keyof Row` | - |
| `legend` | `boolean` | `false` |
| `tooltip` | `boolean` | `false` |
| `aria-label` | `string` | - |
