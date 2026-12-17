---
title: MapControls
section: Maps
order: 16
---

Add zoom, compass, location, and fullscreen controls to `Map`.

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
        <MapControls
          position="top-right"
          showZoom
          showCompass
          showLocate
          showFullscreen
        />
      </Map>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `position` | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` |
| `showZoom` | `boolean` | `true` |
| `showCompass` | `boolean` | `false` |
| `showLocate` | `boolean` | `false` |
| `showFullscreen` | `boolean` | `false` |
| `onLocate` | `(coordinates: { longitude: number; latitude: number }) => void` | - |
