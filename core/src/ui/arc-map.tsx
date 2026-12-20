import { ArcLayer, type ArcLayerProps } from '../lib/maps/layers.js';
import type { MapOptions } from '../lib/maps/types.js';
import { MapCanvas } from '../lib/maps/canvas.js';
import { coordinateError } from '../lib/maps/data.js';

/** Connects supplied origin and destination pairs with curved lines. */
export function ArcMap({ data, onSelect, curvature = 0.2, ...props }: MapOptions & Omit<ArcLayerProps, 'interactive'>) {
    const error =
        coordinateError(data.flatMap((arc) => [arc.from, arc.to])) ??
        (!Number.isFinite(curvature) ? 'Arc curvature must be finite.' : undefined);

    return (
        <MapCanvas {...props} empty={data.length === 0} error={error}>
            <ArcLayer data={data} curvature={curvature} onSelect={onSelect} interactive={props.interactive} />
        </MapCanvas>
    );
}
