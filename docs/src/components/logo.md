---
title: Logo
section: Display
order: 13
---

Display a compact logo in a table or a larger logo in a detail panel.

## Example

```jsx
function Example() {
  const suppliers = [
    { name: "LongLink", description: "Business applications", logo: "/assets/longlink.svg" },
    { name: "Northwind", description: "Food distribution", logo: null },
    { name: "Contoso", description: "Technology services", logo: "/assets/unavailable.svg" }
  ];

  return (
    <Stack gap={6}>
      <Stack direction="horizontal" align="center" gap={4}>
        <Logo src={suppliers[0].logo} alt="" variant="detail" padding="default" />
        <Stack gap={1}>
          <Text size="lg" weight="medium">{suppliers[0].name}</Text>
          <Text tone="muted">{suppliers[0].description}</Text>
        </Stack>
      </Stack>
      <Table wrap aria-label="Supplier logos">
        <TableBody>
          {suppliers.map((supplier) => (
            <TableRow key={supplier.name}>
              <TableCell>
                <Stack direction="horizontal" align="center" gap={3}>
                  <Logo src={supplier.logo} alt="" />
                  <Stack gap={0}>
                    <Text weight="medium">{supplier.name}</Text>
                    <Text size="sm" tone="muted">{supplier.description}</Text>
                  </Stack>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `src` | `string \| Blob \| null` | - |
| `alt` | `string` | - |
| `variant` | `'table' \| 'detail'` | `"table"` |
| `padding` | `'none' \| 'default'` | `"none"` |
