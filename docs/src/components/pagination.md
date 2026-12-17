---
title: Pagination
section: Actions
order: 12
---

Keep the current page in React state and show the matching items.

## Example

```jsx
function Example() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      page={page}
      pageSize={10}
      totalItems={100}
      onPageChange={setPage}
    />
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `page` | `number` | - |
| `onPageChange` | `(page: number) => void` | - |
| `totalItems` | `number` | - |
| `pageSize` | `number` | - |
| `label` | `string` | `"Pagination"` |
