---
title: Filters
section: Forms
order: 14
---

Let users build filters and keep the query state in the parent component.

## Example

```jsx
export default function Example() {
  return <Filters id="inventory" fields={[{ id: 'city', label: 'City' }]} />;
}
```

## Properties

### Filters

| Prop | Type | Default |
| --- | --- | --- |
| `id` | `string` | - |
| `fields` | `FilterField[]` | - |
| `query` | `FilterQuery` | - |
| `defaultQuery` | `FilterQuery` | - |
| `onQueryChange` | `(query: FilterQuery, details: FilterChangeDetails \| { reason: 'restore'; rule: null; field: null }) => void` | - |
| `onBeforeQueryChange` | `(query: FilterQuery, details: FilterChangeDetails) => boolean \| void` | - |
| `labels` | `Partial<FilterLabels>` | - |
| `operatorLabels` | `FilterOperatorLabels` | - |
| `editors` | `FilterEditorRegistry` | - |
| `variant` | `"basic" \| "advanced"` | `"basic"` |
| `advancedMode` | `"popover" \| "inline"` | `"popover"` |
| `advancedAlign` | `"start" \| "center" \| "end"` | `"start"` |
| `reorderable` | `boolean` | `false` |
| `size` | `"sm" \| "default"` | `"default"` |
| `disabled` | `boolean` | `false` |
| `readOnly` | `boolean` | `false` |
| `onConvertToAdvanced` | `() => void` | - |
| `pathCollapse` | `FilterPathCollapse` | `"none"` |
| `maxPathSegments` | `number` | `3` |
| `trigger` | `ReactNode` | - |
| `showClear` | `boolean` | `false` |
| `renderValue` | `(context: FilterValueDisplayContext) => ReactNode` | - |
| `renderChip` | `(rule: FilterRule) => ReactNode` | - |
| `renderEmpty` | `(context: FilterEmptyStateContext) => ReactNode` | - |
| `children` | `ReactNode` | - |

### FilterField

| Prop | Type | Default |
| --- | --- | --- |
| `id / label` | `string` | - |
| `icon / description / keywords / count` | `ReactNode / string / string[] / number` | - |
| `fields` | `FilterField[]` | - |
| `selectable / disabled` | `boolean` | - |
| `type` | `"text" \| "number" \| "range" \| "select" \| "multiselect" \| "boolean"` | - |
| `options` | `FilterOption[]` | - |
| `loadOptions` | `(query, { signal, cursor }) => FilterOption[] \| Promise<FilterOption[] \| FilterLoadResult>` | - |
| `resolveValues` | `(values: string[]) => FilterOption[] \| Promise<FilterOption[]>` | - |
| `operators` | `FilterOperator[] \| ((field) => FilterOperator[])` | - |
| `defaultOperator` | `string` | - |
| `editor` | `FilterEditorRef` | - |
| `renderValue / valueText` | `(context: FilterValueDisplayContext) => ReactNode / string` | - |
| `placeholder` | `string` | - |
| `searchable` | `boolean` | `true` |
| `pinSelected` | `boolean` | `false` |
| `sortSelected` | `"none" \| "label" \| "snapshot"` | `"none"` |
| `validate` | `(context: FilterValidateContext) => string \| null \| undefined \| false` | - |
| `column / data` | `string / unknown` | - |

### FilterOperator

| Prop | Type | Default |
| --- | --- | --- |
| `value / label / arity / inverse / hidden` | `string / string / FilterOperatorArity / string / boolean` | - |

### FilterOption

| Prop | Type | Default |
| --- | --- | --- |
| `value / label` | `string` | - |
| `icon / description / keywords / disabled / data` | `ReactNode / string / string[] / boolean / unknown` | - |
| `exclusive` | `boolean` | - |
