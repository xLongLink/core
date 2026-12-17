---
title: AreaChart
section: Charts
order: 15
---

Show changes over time with a filled area under each line.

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
  /** @type {ChartSeries<(typeof data)[number]>[]} */
  const series = [
    { key: 'requests', label: 'Requests' },
    { key: 'responses', label: 'Responses' },
  ];

  return (
    <Box width="100%">
      <Card footer={<ChartLegend series={series} />}>
        <Box height={280}>
          <AreaChart data={data} xKey="month" series={series} axes tooltip aria-label="Monthly requests and responses" legend={false} />
        </Box>
      </Card>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `padding` | `number` | - |
| `curve` | `"linear" \| "monotone" \| "step"` | `"monotone"` |
| `fill` | `"solid" \| "gradient"` | `"solid"` |
| `xTickFormatter` | `(value: string \| number) => string` | - |
| `yTickFormatter` | `(value: number) => string` | - |
| `data` | `readonly Row[]` | - |
| `xKey` | `keyof Row` | - |
| `axes` | `boolean` | `false` |
| `series` | `readonly ChartSeries<Row>[]` | - |
| `legend` | `boolean` | `false` |
| `tooltip` | `boolean` | `false` |
| `aria-label` | `string` | - |
