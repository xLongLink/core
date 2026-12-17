---
title: Textarea
section: Forms
order: 14
---

Use a labeled text area for multiline input.

## Example

```jsx
function Example() {
  return (
    <Textarea
      name="notes"
      label="Notes"
      description="Instructions for fulfilling this order."
      rows={4}
      placeholder="Add order notes"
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
| `name` | `string` | - |
| `rows` | `number` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
| `readOnly` | `boolean` | - |
| `maxLength` | `number` | - |
| `onChange` | `ChangeEventHandler<HTMLTextAreaElement>` | - |
| `value` | `string` | - |
| `defaultValue` | `string` | - |
