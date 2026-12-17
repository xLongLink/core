---
title: Checkbox
section: Forms
order: 14
---

Let users check or clear an option. Use `label` to name it.

## Example

```jsx
function Example() {
  return (
    <Checkbox
      name="approved"
      label="Approved"
      description="Mark this order as ready for fulfillment."
      defaultChecked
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
| `checked` | `boolean` | - |
| `defaultChecked` | `boolean` | - |
| `indeterminate` | `boolean` | - |
| `onCheckedChange` | `(checked, eventDetails) => void` | - |
| `name` | `string` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
