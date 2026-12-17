---
title: ButtonGroup
section: Actions
order: 12
---

Group related actions horizontally or vertically. Give each group an accessible name.

## Example

```jsx
function Example() {
  return (
    <Stack direction="horizontal" gap={4} align="center" wrap="wrap">
      <ButtonGroup aria-label="Actions">
        <ButtonGroupText>Changes</ButtonGroupText>
        <Button variant="outline">Save</Button>
        <ButtonGroupSeparator />
        <Button variant="outline">Cancel</Button>
        <Button size="icon" aria-label="Add" variant="outline"><Icon icon="plus" size="md" /></Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Vertical actions" orientation="vertical">
        <Button variant="outline">Edit</Button>
        <Button variant="outline">Duplicate</Button>
      </ButtonGroup>
    </Stack>
  );
}
```

## Properties

### ButtonGroup

| Prop | Type | Default |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |
| `aria-label` | `string` | - |
| `children` | `ReactNode` | - |

### ButtonGroupText

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `render` | `ReactElement \| ((props, state) => ReactElement)` | - |

### ButtonGroupSeparator

| Prop | Type | Default |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` |
