---
title: Icon
section: Display
order: 13
---

Choose a Lucide icon by name, such as `search` or `check`.

## Example

```jsx
function Example() {
  const icons = [
    'search', 'info', 'check', 'triangle-exclamation-point',
    'calendar', 'clock', 'users', 'database',
    'copy', 'upload', 'trash', 'wrench'
  ];

  return (
    <Stack align="center" gap={6}>
      <Box width="100%">
        <Grid columns={{ base: 2, sm: 3, xl: 4 }} gap={6} padding={4}>
          {icons.map((icon) => (
            <Stack key={icon} direction="horizontal" align="center" justify="center" gap={4}>
              {['sm', 'md', 'lg'].map((size) => (
                <Icon key={size} icon={icon} size={size} />
              ))}
            </Stack>
          ))}
        </Grid>
      </Box>
      <Stack direction="horizontal" wrap="wrap" align="center" justify="center" gap={4}>
        {['outline', 'elevated', 'soft', 'solid', 'frame'].map((tile) => (
          <Icon key={tile} icon="sparkles" size="lg" tile={tile} />
        ))}
      </Stack>
      <Stack direction="horizontal" wrap="wrap" align="center" justify="center" gap={4}>
        {['default', 'muted', 'warning', 'success', 'destructive'].map((tone) => (
          <Icon key={tone} icon="sparkles" size="lg" tile="soft" tone={tone} />
        ))}
      </Stack>
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `icon` | `IconName` | - |
| `size` | `"sm" \| "lg" \| "md"` | `"md"` |
| `tile` | `"outline" \| "elevated" \| "soft" \| "solid" \| "frame"` | - |
| `tone` | `"default" \| "muted" \| "primary" \| "secondary" \| "outline" \| "warning" \| "success" \| "destructive"` | - |
