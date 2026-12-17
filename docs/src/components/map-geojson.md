---
title: MapGeoJSON
section: Maps
order: 16
---

Draw GeoJSON fills and outlines inside `Map`.

## Example

```jsx
/** @param {{ cantons: MapGeography }} props */
function Switzerland({ cantons }) {
  return (
    <Box width="100%" height={320}>
      <Map
        blank
        center={[8.23, 46.8]}
        zoom={6}
        attributionControl={{ compact: true, customAttribution: "© swisstopo (2022), via geoBoundaries" }}
      >
        <MapGeoJSON data={cantons} linePaint={{ 'line-width': 1 }} />
      </Map>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `data` | `GeoJSON FeatureCollection \| Feature \| Geometry \| string` | - |
| `id` | `string` | - |
| `promoteId` | `string` | - |
| `fillPaint` | `MapLibre fill paint \| false` | - |
| `linePaint` | `MapLibre line paint \| false` | - |
| `fillHoverPaint` | `MapLibre fill paint` | - |
| `interactive` | `boolean` | `false` |
| `onClick` | `(event: MapGeoJSONEvent) => void` | - |
| `onHover` | `(event: MapGeoJSONEvent \| null) => void` | - |
| `beforeId` | `string` | - |
