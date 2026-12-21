import { MapCanvas } from '../lib/maps/canvas.js';
import { coordinateError, routeError } from '../lib/maps/data.js';
import { ArcLayer, ClusterLayer, MarkerLayer, RouteLayer } from '../lib/maps/layers.js';
import type { MapArc, MapMarker, MapOptions, MapRoute } from '../lib/maps/types.js';

const emptyLayer = [] as const;

/** Displays one street map with optional location, route, cluster, and connection layers. */
export function StreetMap({
    locations = emptyLayer,
    routes = emptyLayer,
    clusters = emptyLayer,
    connections = emptyLayer,
    onSelectLocation,
    ...props
}: MapOptions & {
    locations?: readonly MapMarker[];
    routes?: readonly MapRoute[];
    clusters?: readonly MapMarker[];
    connections?: readonly MapArc[];
    onSelectLocation?: (location: MapMarker) => void;
}) {
    const error =
        coordinateError([
            ...locations.map((location) => location.coordinates),
            ...clusters.map((location) => location.coordinates),
            ...connections.flatMap((connection) => [connection.from, connection.to])
        ]) ?? routeError(routes);

    return (
        <MapCanvas {...props} error={error}>
            {routes.length > 0 && <RouteLayer data={routes} interactive={props.interactive} />}
            {connections.length > 0 && <ArcLayer data={connections} interactive={props.interactive} />}
            {clusters.length > 0 && (
                <ClusterLayer data={clusters} interactive={props.interactive} onSelect={onSelectLocation} />
            )}
            {locations.length > 0 && (
                <MarkerLayer data={locations} interactive={props.interactive} onSelect={onSelectLocation} />
            )}
        </MapCanvas>
    );
}
