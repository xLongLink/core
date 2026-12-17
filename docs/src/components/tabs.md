---
title: Tabs
section: Layouts
order: 11
---

Let users switch between related panels.

## Example

```jsx
function Example() {
  return (
    <Tabs id="section" defaultValue="overview" items={[
      { value: 'overview', label: 'Overview', content: <Text>Overview content</Text> },
      { value: 'activity', label: 'Activity', content: <Text>Activity content</Text> }
    ]} />
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `id` | `string` | - |
| `items` | `readonly TabItem[]` | - |
| `defaultValue` | `string` | - |
| `onValueChange` | `(value: string) => void` | - |
| `value` | `string` | - |
| `variant` | `"default" \| "line"` | `"default"` |
| `items[].disabled` | `boolean` | - |
| `items[].value` | `string` | - |
| `items[].label` | `ReactNode` | - |
| `items[].content` | `ReactNode` | - |
| `items[].keepMounted` | `boolean` | `false` |
