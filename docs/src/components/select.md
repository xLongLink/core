---
title: Select
section: Forms
order: 14
---

Let users choose one or more options from a list.

## Example

```jsx
function Example() {
  return (
    <Select
      name="status"
      label="Status"
      description="Choose the current order status."
      defaultValue="open"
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
| `id` | `string` | - |
| `form` | `string` | - |
| `autoComplete` | `string` | - |
| `readOnly` | `boolean` | - |
| `inputRef` | `Ref<HTMLInputElement>` | - |
| `ref` | `Ref<HTMLButtonElement>` | - |
| `onBlur / onFocus` | `FocusEventHandler<HTMLButtonElement>` | - |
| `aria-label / aria-labelledby / aria-describedby / aria-invalid` | `ARIA attributes` | - |
| `label` | `string` | - |
| `description` | `string` | - |
| `error` | `string` | - |
| `options` | `readonly FormOption[]` | - |
| `placeholder` | `string` | - |
| `multiple` | `boolean` | `false` |
| `value` | `string \| readonly string[] \| null` | - |
| `defaultValue` | `string \| readonly string[] \| null` | - |
| `onValueChange` | `(value, details) => void` | - |
| `name` | `string` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
| `size` | `"default" \| "sm"` | `"default"` |
