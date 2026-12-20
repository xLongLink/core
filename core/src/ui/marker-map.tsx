import { MarkerLayer, type MarkerLayerProps } from '../lib/maps/layers.js';
import type { MapOptions } from '../lib/maps/types.js';
import { MapCanvas } from '../lib/maps/canvas.js';
import { coordinateError } from '../lib/maps/data.js';

/** Displays named locations with keyboard-accessible markers and optional popups. */
export function MarkerMap({ data, onSelect, ...props }: MapOptions & Omit<MarkerLayerProps, 'interactive'>) {
    const error = coordinateError(data.map((marker) => marker.coordinates));

    return (
        <MapCanvas {...props} empty={data.length === 0} error={error}>
            <MarkerLayer data={data} onSelect={onSelect} interactive={props.interactive} />
        </MapCanvas>
    );
}
