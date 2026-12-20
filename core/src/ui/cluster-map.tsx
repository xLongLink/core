import { ClusterLayer, type ClusterLayerProps } from '../lib/maps/layers.js';
import type { MapOptions } from '../lib/maps/types.js';
import { MapCanvas } from '../lib/maps/canvas.js';
import { coordinateError } from '../lib/maps/data.js';

/** Groups nearby locations on the map and expands clusters when activated. */
export function ClusterMap({
    data,
    onSelect,
    radius = 50,
    ...props
}: MapOptions & Omit<ClusterLayerProps, 'interactive'>) {
    const error =
        coordinateError(data.map((marker) => marker.coordinates)) ??
        (!Number.isFinite(radius) || radius <= 0 ? 'Cluster radius must be positive.' : undefined);

    return (
        <MapCanvas {...props} empty={data.length === 0} error={error}>
            <ClusterLayer data={data} radius={radius} onSelect={onSelect} interactive={props.interactive} />
        </MapCanvas>
    );
}
