import { RouteLayer, type RouteLayerProps } from '../lib/maps/layers.js';
import type { MapOptions } from '../lib/maps/types.js';
import { routeError } from '../lib/maps/data.js';
import { MapCanvas } from '../lib/maps/canvas.js';

/** Draws supplied route geometry without requesting a routing service. */
export function RouteMap({ data, onSelect, ...props }: MapOptions & Omit<RouteLayerProps, 'interactive'>) {
    const error = routeError(data);

    return (
        <MapCanvas {...props} empty={data.length === 0} error={error}>
            <RouteLayer data={data} onSelect={onSelect} interactive={props.interactive} />
        </MapCanvas>
    );
}
