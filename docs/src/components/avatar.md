---
title: Avatar
section: Display
order: 13
---

Show a profile image or a generated fallback when the image is missing.

## Example

```jsx
function Example() {
  return (
    <Stack direction="horizontal" gap={6} align="center">
      <AvatarGroup>
        <Avatar name="Ada Lovelace" shape="circle" size="sm" />
        <Avatar name="Ada Lovelace" shape="circle" size="md" />
        <Avatar name="Ada Lovelace" shape="circle" size="lg" />
      </AvatarGroup>

      <AvatarGroup>
        <Avatar name="Ada Lovelace" shape="rounded" size="sm" />
        <Avatar name="Ada Lovelace" shape="rounded" size="md" />
        <Avatar name="Ada Lovelace" shape="rounded" size="lg" />
      </AvatarGroup>

      <AvatarGroup>
        <Avatar name="Ada Lovelace" shape="square" size="sm" />
        <Avatar name="Ada Lovelace" shape="square" size="md" />
        <Avatar name="Ada Lovelace" shape="square" size="lg" />
      </AvatarGroup>
    </Stack>
  );
}
```

## Properties

### Avatar

| Prop | Type | Default |
| --- | --- | --- |
| `shape` | `"circle" \| "square" \| "rounded"` | `"circle"` |
| `name` | `string` | - |
| `src` | `string \| null` | - |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |

### AvatarGroup

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
