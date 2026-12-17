---
title: React illustrations
section: Brand
icon: workflow
order: 7
---

`Sketch` adds chalk texture to the same paths that `draw` generates.
Use `Hatch` for shading and `Stroke` for lines and accents.
Use `fill={paper}` from `@xlonglink/core/ink` to cover shapes underneath a stroke.
Pass text as `overlay` to keep it sharp.

```tsx
import { Sketch, Hatch, Stroke } from '@xlonglink/core/react';

export function Note() {
    return <Sketch viewBox="0 0 200 100" aria-hidden="true">
        <Hatch d="M20 20h160v60H20z" />
        <Stroke color="amber" d="M40 50h120" />
    </Sketch>;
}
```
