---
title: Map
section: Maps
order: 16
---

Combine map layers and controls inside `Map`.

## Example

```jsx
export default function Example() {
  return (
    <Box width="100%" height={320}>
      <Map center={[0, 20]} zoom={0} projection={{ type: 'globe' }} />
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `blank` | `boolean` | `false` |
| `center` | `[number, number]` | - |
| `zoom` | `number` | - |
| `projection` | `{ type: "mercator" \| "globe" }` | - |
| `viewport` | `Partial<MapViewport>` | - |
| `onViewportChange` | `(viewport: MapViewport) => void` | - |
| `ref` | `Ref<MapLibreGL.Map>` | - |
| `loading` | `boolean` | `false` |
