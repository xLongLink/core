---
title: Switch
section: Forms
order: 14
---

Let users turn a setting on or off.

## Example

```jsx
function Example() {
  const [checked, setChecked] = useState(true);

  return (
    <Switch
      name="notifications"
      label="Email notifications"
      description="Receive an email when an order changes."
      checked={checked}
      onCheckedChange={setChecked}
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
| `onCheckedChange` | `(checked, eventDetails) => void` | - |
| `size` | `"sm" \| "md"` | `"md"` |
| `disabled` | `boolean` | - |
| `name` | `string` | - |
