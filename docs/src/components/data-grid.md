---
title: DataGrid
section: Display
order: 13
---

Pass local records to `data`. The grid infers columns from the first row and paginates automatically.

## Example

```jsx
const files = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Document ${index + 1}`,
  type: index % 2 === 0 ? 'PDF' : 'CSV'
}));

export default function Files() {
  return (
    <DataGrid
      data={files}
      columns={[{ key: "name", label: "File" }, { key: "type" }]}
      searchable
      sortable
      selectable
      pageSize={5}
    />
  );
}
```

## Properties

### DataGrid

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `T[]` | - |
| `columns` | `DataGridColumn<T>[]` | - |
| `searchable` | `boolean` | `false` |
| `sortable` | `boolean` | `false` |
| `pageSize` | `number` | `10` |
| `selectable` | `boolean \| "single" \| "multiple"` | `false` |
| `rowKey` | `keyof T` | `"id"` |
| `onSelectionChange` | `(rows: T[]) => void` | - |
| `table` | `ReactTable<DataGridFeatures, T>` | - |
| `emptyMessage` | `ReactNode` | - |
| `children` | `ReactNode` | - |
| `isLoading` | `boolean` | `false` |
| `loadingMode` | `"skeleton" \| "spinner"` | `"skeleton"` |
| `loadingMessage` | `ReactNode` | - |
| `onRowClick` | `(row: T) => void` | - |
| `onCellsChange` | `(details: DataGridCellsChangeDetails<T>) => void` | - |
| `onCellEditRequest` | `(request: DataGridCellEditRequest<T>) => void` | - |
| `onCellSelectionChange` | `(snapshot: DataGridCellSelectionSnapshot) => void` | - |
| `onCellsCopy` | `(details: DataGridCopyDetails) => void` | - |
| `onRowCreate` | `() => void` | - |
| `rowCreateLabel` | `ReactNode` | `"Add row"` |
| `appendRow` | `ReactNode` | - |
| `getRowStatus` | `(row: T) => DataGridRowStatus \| undefined` | - |
| `getCellStatus` | `(row: T, columnId: string) => DataGridCellStatus \| undefined` | - |
| `fetchingMoreMessage` | `ReactNode` | - |
| `allRowsLoadedMessage` | `ReactNode` | - |
| `tableLayout.cellSelection` | `boolean` | `false` |
| `tableLayout.cellSelectionMode` | `"single" \| "range"` | `"range"` |
| `tableLayout.cellFillHandle` | `boolean` | `false` |
| `tableLayout.cellEditMode` | `"dblclick" \| "click"` | `"dblclick"` |
| `tableLayout.cellEditEnterAdvance` | `boolean` | `false` |
| `tableLayout.cellFillHandleVariant` | `"dot" \| "ring" \| "square"` | `"dot"` |
| `i18n` | `{ labels?: Partial<DataGridI18nLabels> }` | - |
| `tableLayout` | `DataGridProps<F, T>["tableLayout"]` | - |

### DataGridColumnMeta

| Prop | Type | Default |
| --- | --- | --- |
| `headerTitle` | `string` | - |
| `skeleton` | `ReactNode` | - |
| `expandedContent` | `(row: T) => ReactNode` | - |
| `autoSize` | `boolean` | - |
| `headerColSpan` | `number` | - |
| `fillWidth` | `boolean` | - |
| `cellEdit` | `DataGridColumnCellEdit<T>` | - |

### DataGridColumnCellEdit

| Prop | Type | Default |
| --- | --- | --- |
| `editable` | `boolean \| ((row: T) => boolean)` | `true` |
| `parse` | `(raw: string, row: T) => unknown` | - |
| `format` | `(value: unknown, row: T) => string` | - |
| `clearValue` | `unknown` | `null` |
| `control` | `"text" \| "textarea"` | - |

### DataGridContainer

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |

### DataGridScrollArea

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `orientation` | `"horizontal" \| "vertical" \| "both"` | `"both"` |

### DataGridTable

| Prop | Type | Default |
| --- | --- | --- |
| `footerContent` | `ReactNode` | - |
| `renderHeader` | `boolean` | `true` |

### DataGridColumnHeader

| Prop | Type | Default |
| --- | --- | --- |
| `column` | `Column<DataGridFeatures, T, V>` | - |
| `title` | `string` | - |
| `icon` | `ReactNode` | - |
| `filter` | `ReactNode` | - |
| `visibility` | `boolean` | `false` |

### DataGridTableRowSelect

| Prop | Type | Default |
| --- | --- | --- |
| `row` | `Row<DataGridFeatures, T>` | - |

### DataGridPagination

| Prop | Type | Default |
| --- | --- | --- |
| `sizes` | `number[]` | `[5,10,25,50,100]` |
| `moreLimit` | `number` | `5` |
| `info` | `string` | - |
| `rowsPerPageLabel` | `string` | - |
| `previousPageLabel` | `string` | - |
| `nextPageLabel` | `string` | - |
