---
title: RadioGroup
section: Forms
order: 14
---

Let users choose one option from a visible list.

## Example

```jsx
function Example() {
  return (
    <RadioGroup
      name="plan"
      label="Plan"
      description="Choose a plan for this workspace."
      defaultValue="team"
      options={[
        { value: "solo", label: "Solo" },
        { value: "team", label: "Team" },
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
| `name` | `string` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
| `value` | `string` | - |
| `defaultValue` | `string` | - |
| `onValueChange` | `(value: string, eventDetails) => void` | - |
