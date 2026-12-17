---
title: Combobox
section: Forms
order: 14
---

Let users search a list and select one or more options.

## Example

```jsx
function Example() {
  return (
    <Combobox
      name="status"
      label="Status"
      description="Search for an order status."
      placeholder="Search statuses"
      options={[
        { value: "open", label: "Open" },
        { value: "closed", label: "Closed" },
      ]}
    />
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | - |
| `description` | `string` | - |
| `error` | `string` | - |
| `options` | `readonly FormOption[]` | - |
| `placeholder` | `string` | - |
| `emptyText` | `string` | `"No results"` |
| `multiple` | `boolean` | `false` |
| `name` | `string` | - |
| `form` | `string` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
| `readOnly` | `boolean` | - |
| `value` | `string \| readonly string[] \| null` | - |
| `defaultValue` | `string \| readonly string[] \| null` | - |
| `onValueChange` | `(value, details) => void` | - |
| `inputValue` | `string` | - |
| `onInputValueChange` | `(value: string, eventDetails) => void` | - |
