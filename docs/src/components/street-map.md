---
title: StreetMap
section: Maps
order: 16
---

Set the map center and zoom. Add markers, routes, clusters, or connections as needed.

## Example

```jsx
function Example() {
  return (
    <Box width="100%" height={320}>
      <StreetMap center={[8.23, 46.8]} zoom={5.8} aria-label="Swiss service network" />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `locations` | `readonly MapMarker[]` | - |
| `routes` | `readonly MapRoute[]` | - |
| `clusters` | `readonly MapMarker[]` | - |
| `connections` | `readonly MapArc[]` | - |
| `onSelectLocation` | `(location: MapMarker) => void` | - |
| `center` | `[number, number]` | `[0,20]` |
| `zoom` | `number` | `2` |
| `controls` | `boolean \| MapControlsOptions` | `true` |
| `interactive` | `boolean` | `true` |
| `blank` | `boolean` | `false` |
| `projection` | `"mercator" \| "globe"` | `"mercator"` |
| `viewport` | `Partial<MapViewport>` | - |
| `onViewportChange` | `(viewport: MapViewport) => void` | - |
| `aria-label` | `string` | `"Map"` |
