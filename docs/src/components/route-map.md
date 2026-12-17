---
title: RouteMap
section: Maps
order: 16
---

Draw a route through a sequence of longitude and latitude pairs.

## Example

```jsx
function Example() {
  /** @type {MapRoute[]} */
  const data = [{ id: 'delivery', coordinates: [[8.5417, 47.3769], [8.3093, 47.0502], [7.4474, 46.948]] }];

  return (
    <Box width="100%" height={320}>
      <RouteMap data={data} center={[8.23, 46.8]} zoom={5.8} aria-label="Swiss service network" />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `readonly MapRoute[]` | - |
| `onSelect` | `(route: MapRoute) => void` | - |
| `center` | `[number, number]` | `[0,20]` |
| `zoom` | `number` | `2` |
| `controls` | `boolean \| MapControlsOptions` | `true` |
| `interactive` | `boolean` | `true` |
| `blank` | `boolean` | `false` |
| `projection` | `"mercator" \| "globe"` | `"mercator"` |
| `viewport` | `Partial<MapViewport>` | - |
| `onViewportChange` | `(viewport: MapViewport) => void` | - |
| `aria-label` | `string` | `"Map"` |
