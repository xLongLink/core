---
title: Table
section: Display
order: 13
---

Arrange data in rows and columns. Set `wrap` to allow multiline cells.

## Example

```jsx
function Example() {
  const projects = [
    { name: 'Website', team: 'Marketing', owner: 'Alice Chen', status: 'Active', icon: 'globe' },
    { name: 'Mobile app', team: 'Product', owner: 'Sam Rivera', status: 'Draft', icon: 'smartphone' },
    { name: 'Dashboard', team: 'Analytics', owner: 'Jordan Lee', status: 'Active', icon: 'layout-dashboard' }
  ];

  return (
    <Box width="80%">
      <Table aria-label="Projects">
        <TableCaption>Current projects and their status</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Project</TableHead>
            <TableHead scope="col">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.name}>
              <TableCell>
                <Stack direction="horizontal" align="center" gap={2}>
                  <Icon icon={project.icon} size="md" tile="outline" />
                  <Stack gap={0}>
                    <Text weight="medium">{project.name}</Text>
                    <Text size="sm" tone="muted">{project.team} · {project.owner}</Text>
                  </Stack>
                </Stack>
              </TableCell>
              <TableCell>{project.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>{projects.length} projects</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Box>
  );
}
```

## Properties

### Table

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `wrap` | `boolean` | `false` |

### TableHeader

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |

### TableBody

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |

### TableFooter

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |

### TableRow

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |

### TableHead

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `scope` | `"col" \| "row" \| "colgroup" \| "rowgroup"` | - |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `colSpan / rowSpan` | `number` | - |

### TableCell

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `colSpan / rowSpan` | `number` | - |

### TableCaption

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
