---
title: ArcMap
section: Maps
order: 16
---

Draw curved connections between locations.

## Example

```jsx
function Example() {
  /** @type {MapArc[]} */
  const data = [
    { id: 'zurich-bern', from: [8.5417, 47.3769], to: [7.4474, 46.948] },
    { id: 'zurich-lucerne', from: [8.5417, 47.3769], to: [8.3093, 47.0502] },
  ];

  return (
    <Box width="100%" height={320}>
      <ArcMap data={data} center={[8.23, 46.8]} zoom={5.8} aria-label="Office connections" />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `readonly MapArc[]` | - |
| `onSelect` | `(arc: MapArc) => void` | - |
| `curvature` | `number` | `0.2` |
| `center` | `[number, number]` | `[0,20]` |
| `zoom` | `number` | `2` |
| `controls` | `boolean \| MapControlsOptions` | `true` |
| `interactive` | `boolean` | `true` |
| `blank` | `boolean` | `false` |
| `projection` | `"mercator" \| "globe"` | `"mercator"` |
| `viewport` | `Partial<MapViewport>` | - |
| `onViewportChange` | `(viewport: MapViewport) => void` | - |
| `aria-label` | `string` | `"Map"` |
