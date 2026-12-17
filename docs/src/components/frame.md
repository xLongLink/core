---
title: Frame
section: Layouts
order: 11
---

Place a header and footer around a single content panel.

## Example

```jsx
const files = [
  { name: 'purchase-order-871.pdf', type: 'PDF' },
  { name: 'invoice-1042.pdf', type: 'PDF' },
  { name: 'delivery-note-239.pdf', type: 'PDF' },
  { name: 'inventory.csv', type: 'CSV' },
  { name: 'pricing.xlsx', type: 'XLSX' },
  { name: 'product-photo.webp', type: 'WEBP' },
];

function Example() {
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
  const term = search.trim().toLowerCase();
  const data = useMemo(() => files.filter((file) => file.name.includes(term)), [term]);
  const columns = [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataGridColumnHeader column={column} title="File" />,
    },
    { accessorKey: 'type', header: 'Type' },
  ];
  const table = useTable({
    features: dataGridFeatures,
    data,
    columns,
    getRowId: (file) => file.name,
    state: { pagination },
    onPaginationChange: setPagination,
  });

  function changeSearch(value) {
    setSearch(value);
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  }

  return (
    <Box width="100%" maxWidth={640}>
      <DataGrid
        table={table}
        tableLayout={{ dense: true, headerBackground: false, rowBorder: true }}
        emptyMessage={
          <Empty title="No files found">
            <Button size="sm" variant="outline" onClick={() => changeSearch('')}>Clear search</Button>
          </Empty>
        }
      >
        <Frame
          action={
            <Input
              aria-label="Search files"
              placeholder="Search files"
              value={search}
              onChange={(event) => changeSearch(event.currentTarget.value)}
            />
          }
          footer={<DataGridPagination sizes={[5, 10]} />}
        >
          <DataGridScrollArea orientation="horizontal">
            <DataGridTable />
          </DataGridScrollArea>
        </Frame>
      </DataGrid>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `ReactNode` | - |
| `description` | `ReactNode` | - |
| `action` | `ReactNode` | - |
| `children` | `ReactNode` | - |
| `footer` | `ReactNode` | - |
| `padding` | `"default" \| "none"` | `"default"` |
| `variant` | `"default" \| "inverse" \| "ghost"` | `"default"` |
| `spacing` | `"xs" \| "sm" \| "default" \| "lg"` | `"xs"` |
| `stacked` | `boolean` | `false` |
| `dense` | `boolean` | `false` |
