import { useMemo } from 'react';
import type { FeatureCollection, Point } from 'geojson';
import * as mapcn from './renderer.js';
import type { MapArc, MapMarker, MapRoute } from './types.js';

export type ArcLayerProps = {
    data: readonly MapArc[];
    curvature?: number;
    onSelect?: (arc: MapArc) => void;
    interactive?: boolean;
};

/** Renders origin and destination connections inside an existing map. */
export function ArcLayer({ data, onSelect, curvature = 0.2, interactive = true }: ArcLayerProps) {
    return (
        <mapcn.MapArc
            data={[...data]}
            curvature={curvature}
            interactive={interactive && Boolean(onSelect)}
            onClick={(event) => onSelect?.(event.arc)}
        />
    );
}

export type ClusterLayerProps = {
    data: readonly MapMarker[];
    radius?: number;
    onSelect?: (marker: MapMarker) => void;
    interactive?: boolean;
};

/** Renders clustered locations inside an existing map. */
export function ClusterLayer({ data, onSelect, radius = 50, interactive = true }: ClusterLayerProps) {
    const points = useMemo<FeatureCollection<Point, { id: string }>>(
        () => ({
            type: 'FeatureCollection',
            features: data.map((marker) => ({
                type: 'Feature',
                properties: { id: marker.id },
                geometry: { type: 'Point', coordinates: marker.coordinates }
            }))
        }),
        [data]
    );
    return (
        <mapcn.MapClusterLayer
            key={radius}
            data={points}
            clusterRadius={radius}
            onPointClick={(feature) => {
                const marker = data.find((location) => location.id === feature.properties.id);
                if (marker && interactive) onSelect?.(marker);
            }}
            onClusterClick={interactive ? undefined : () => {}}
        />
    );
}

export type MarkerLayerProps = {
    data: readonly MapMarker[];
    onSelect?: (marker: MapMarker) => void;
    interactive?: boolean;
};

/** Renders named locations inside an existing map. */
export function MarkerLayer({ data, onSelect, interactive = true }: MarkerLayerProps) {
    return (
        <>
            {data.map((marker) => (
                <mapcn.MapMarker key={marker.id} longitude={marker.coordinates[0]} latitude={marker.coordinates[1]}>
                    <mapcn.MarkerContent>
                        <button
                            type="button"
                            disabled={!interactive}
                            aria-label={marker.label}
                            className="size-4 rounded-full border-2 border-background bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            onClick={() => onSelect?.(marker)}
                        />
                    </mapcn.MarkerContent>
                    <mapcn.MarkerPopup closeButton>
                        <div className="flex flex-col gap-1">
                            <span className="font-medium">{marker.label}</span>
                            {marker.description && <span className="text-muted-foreground">{marker.description}</span>}
                        </div>
                    </mapcn.MarkerPopup>
                </mapcn.MapMarker>
            ))}
        </>
    );
}

export type RouteLayerProps = {
    data: readonly MapRoute[];
    onSelect?: (route: MapRoute) => void;
    interactive?: boolean;
};

/** Renders supplied routes inside an existing map. */
export function RouteLayer({ data, onSelect, interactive = true }: RouteLayerProps) {
    return (
        <>
            {data.map((route) => (
                <mapcn.MapRoute
                    key={route.id}
                    coordinates={route.coordinates}
                    interactive={interactive && Boolean(onSelect)}
                    onClick={() => onSelect?.(route)}
                />
            ))}
        </>
    );
}
