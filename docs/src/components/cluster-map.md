---
title: ClusterMap
section: Maps
order: 16
---

Group nearby markers into clusters that users can expand.

## Example

```jsx
function Example() {
  /** @type {MapMarker[]} */
  const data = [
    { id: 'zurich', coordinates: [8.5417, 47.3769], label: 'Zurich', description: 'Main office' },
    { id: 'bern', coordinates: [7.4474, 46.948], label: 'Bern', description: 'Regional office' },
    { id: 'lucerne', coordinates: [8.3093, 47.0502], label: 'Lucerne', description: 'Service center' },
  ];

  return (
    <Box width="100%" height={320}>
      <ClusterMap data={data} center={[8.23, 46.8]} zoom={5.8} aria-label="Swiss service network" />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `readonly MapMarker[]` | - |
| `onSelect` | `(marker: MapMarker) => void` | - |
| `radius` | `number` | `50` |
| `center` | `[number, number]` | `[0,20]` |
| `zoom` | `number` | `2` |
| `controls` | `boolean \| MapControlsOptions` | `true` |
| `interactive` | `boolean` | `true` |
| `blank` | `boolean` | `false` |
| `projection` | `"mercator" \| "globe"` | `"mercator"` |
| `viewport` | `Partial<MapViewport>` | - |
| `onViewportChange` | `(viewport: MapViewport) => void` | - |
| `aria-label` | `string` | `"Map"` |
