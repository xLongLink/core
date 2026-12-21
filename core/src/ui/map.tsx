import { useEffect } from 'react';
import type { RefAttributes } from 'react';
import { ErrorBoundary, useErrorBoundary } from 'react-error-boundary';

import * as mapcn from '../lib/maps/renderer.js';
import { controlProps, type PublicComponent, publicComponent, type PublicProps } from '../lib/props.js';
import { Button } from './button.js';
import { Empty } from './empty.js';

export const MapGeoJSON: PublicComponent<typeof mapcn.MapGeoJSON> = publicComponent(mapcn.MapGeoJSON);
export const MapControls: PublicComponent<typeof mapcn.MapControls> = publicComponent(mapcn.MapControls);

function MapStatus() {
    const { map, isLoaded } = mapcn.useMap();
    const { showBoundary } = useErrorBoundary();

    useEffect(() => {
        if (!map) return;
        const fail = () => showBoundary(new Error('Map resources could not be loaded.'));
        map.on('error', fail);
        return () => {
            map.off('error', fail);
        };
    }, [map, showBoundary]);

    return isLoaded ? null : (
        <span role="status" className="sr-only">
            Loading map
        </span>
    );
}

/** Keeps initialization and resource failures local to the composed map region. */
export function Map({
    children,
    theme: _theme,
    ...props
}: PublicProps<mapcn.MapProps & RefAttributes<mapcn.MapRef>> & { theme?: never }) {
    return (
        <ErrorBoundary
            fallbackRender={({ resetErrorBoundary }) => (
                <div role="alert" className="flex h-full min-w-0 flex-1 items-center justify-center">
                    <Empty title="Unable to load map">
                        <Button type="button" size="sm" variant="outline" onClick={resetErrorBoundary}>
                            Retry
                        </Button>
                    </Empty>
                </div>
            )}
        >
            <mapcn.Map {...controlProps(props)}>
                <MapStatus />
                {children}
            </mapcn.Map>
        </ErrorBoundary>
    );
}
