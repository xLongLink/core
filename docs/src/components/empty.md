---
title: Empty
section: Display
order: 13
---

Explain why a list is empty and offer a next step.

## Example

```jsx
function Example() {
  return (
    <Empty
      icon="folder-code"
      title="No Projects Yet"
      description="You haven't created any projects yet. Get started by creating your first project."
    >
      <Button type="button">Create Project</Button>
      <Button type="button" variant="outline">Import Project</Button>
    </Empty>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `icon` | `IconName` | - |
| `title` | `ReactNode` | - |
| `description` | `ReactNode` | - |
| `children` | `ReactNode` | - |
