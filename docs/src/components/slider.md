---
title: Slider
section: Forms
order: 14
---

Let users adjust a single value or a range.

## Example

```jsx
function Example() {
  return (
    <Slider
      name="progress"
      label="Progress"
      description="Percentage complete."
      defaultValue={60}
      min={0}
      max={100}
      step={1}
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
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `name` | `string` | - |
| `form` | `string` | - |
| `disabled` | `boolean` | - |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `value` | `number \| readonly number[]` | - |
| `defaultValue` | `number \| readonly number[]` | - |
| `onValueChange` | `(value: Value, details: SliderChangeEventDetails) => void` | - |
| `onValueCommitted` | `(value: Value, details: SliderCommitEventDetails) => void` | - |
| `minStepsBetweenValues` | `number` | `0` |
| `largeStep` | `number` | `10` |
| `thumbAlignment` | `"center" \| "edge" \| "edge-client-only"` | `"edge"` |
| `thumbCollisionBehavior` | `"push" \| "swap" \| "none"` | `"push"` |
| `format` | `Intl.NumberFormatOptions` | - |
| `locale` | `Intl.LocalesArgument` | - |
