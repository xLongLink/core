---
title: Menu
section: Layouts
order: 11
---

Show navigation beside the selected section.

## Example

```jsx
function Example() {
  return (
    <Stack padding={4}>
      <Menu sections={[{
        title: 'Settings',
        entries: [
          { kind: 'item', label: 'Profile', icon: 'user-round', content: <Text>Profile settings</Text> },
          {
            kind: 'subsection',
            label: 'Workflow',
            icon: 'wrench',
            items: [
              { label: 'Automation', icon: 'refresh-cw', content: <Text>Automation settings</Text> },
              { label: 'Schedule', icon: 'calendar', content: <Text>Schedule settings</Text> }
            ]
          },
          {
            kind: 'subsection',
            label: 'Workspace',
            icon: 'building-complex',
            items: [
              { label: 'Members', icon: 'users', content: <Text>Workspace members</Text> },
              { label: 'Data', icon: 'database', content: <Text>Workspace data</Text> }
            ]
          }
        ]
      }]} />
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `value` | `string` | - |
| `onValueChange` | `(value: string) => void` | - |
| `sections` | `readonly MenuSection[]` | - |
| `gap` | `number` | `3` |
| `sections[].entries` | `readonly MenuEntry[]` | - |
| `sections[].isHeaderHidden` | `boolean` | - |
| `sections[].title` | `string` | - |
| `item.content` | `ReactNode` | - |
| `item.icon` | `IconName` | - |
| `item.label` | `string` | - |
| `subsection.items` | `readonly MenuItem[]` | - |
| `subsection.icon` | `IconName` | - |
| `subsection.label` | `string` | - |
