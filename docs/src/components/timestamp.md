---
title: Timestamp
section: Display
order: 13
---

Display a date or time in a standard format.

## Example

```jsx
function Example() {
  return <Timestamp value="2026-10-02T12:00:00Z" format="date_time" />;
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `string \| number` | - |
| `format` | `"date" \| "date_long" \| "date_weekday" \| "date_time" \| "time" \| "relative" \| "system_date" \| "system_date_time" \| "system_time"` | `"date_time"` |
| `timeZone` | `string` | - |
