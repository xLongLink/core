'use client';

import type * as GeoJSON from 'geojson';
import { Loader2, Locate, Maximize, Minus, Plus, X } from 'lucide-react';
import type * as MapLibreGL from 'maplibre-gl';
import {
    createContext,
    forwardRef,
    type ReactNode,
    useCallback,
    useContext,
    useEffect,
    useId,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore
} from 'react';
import { createPortal } from 'react-dom';

import { cn } from '../../utils.js';

type MapLibreModule = typeof MapLibreGL;

let maplibrePromise: Promise<MapLibreModule> | null = null;

function loadMapLibre() {
    maplibrePromise ??= Promise.all([
        import('maplibre-gl'),
        import('maplibre-gl/dist/maplibre-gl-worker.mjs', { with: { type: 'file' } })
    ])
        .then(([lib, { default: workerUrl }]) => {
            if (!lib.getWorkerUrl()) lib.setWorkerUrl(workerUrl);
            return lib;
        })
        .catch((error: unknown) => {
            maplibrePromise = null;
            throw error;
        });
    return maplibrePromise;
}

const defaultStyles = {
    dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json'
};

// A tile-less, dependency-free style with a transparent background. Use it for
// data visualizations (choropleths, world arcs, dot maps) where you draw your
// own layers and don't need a street basemap. The easiest way to opt in is the
// `blank` prop:
//   <Map blank>...</Map>
// The transparent background lets the themed container show through.
const blankMapStyle: MapLibreGL.StyleSpecification = {
    version: 8,
    sources: {},
    layers: [{ id: 'background', type: 'background', paint: { 'background-color': 'rgba(0, 0, 0, 0)' } }]
};

// On a globe the background only covers the sphere, so a neutral tint gives it
// a visible edge in both themes.
const blankGlobeStyle: MapLibreGL.StyleSpecification = {
    ...blankMapStyle,
    projection: { type: 'globe' },
    layers: [{ id: 'background', type: 'background', paint: { 'background-color': 'rgba(128, 128, 128, 0.12)' } }]
};

// Prevent equivalent inline style objects from triggering a full map style reload.
function useStableValue<T>(value: T): T {
    const key = useMemo(() => JSON.stringify(value) ?? '', [value]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return useMemo(() => value, [key]);
}

function mergeHoverPaint<T extends Record<string, unknown>>(paint: T, hoverPaint: T | undefined): T {
    if (!hoverPaint) return paint;
    const merged: Record<string, unknown> = { ...paint };
    for (const [key, hoverValue] of Object.entries(hoverPaint)) {
        if (hoverValue === undefined) continue;
        const baseValue = merged[key];
        merged[key] =
            baseValue === undefined
                ? hoverValue
                : ['case', ['boolean', ['feature-state', 'hover'], false], hoverValue, baseValue];
    }
    return merged as T;
}

type Theme = 'light' | 'dark';

// Check the document for an explicit theme (works with next-themes, etc.).
// Covers both `attribute="class"` (the default) and `attribute="data-theme"`.
function getDocumentTheme(): Theme | null {
    if (typeof document === 'undefined') return null;
    const root = document.documentElement;
    if (root.classList.contains('dark')) return 'dark';
    if (root.classList.contains('light')) return 'light';
    const dataTheme = root.dataset.theme;
    if (dataTheme === 'dark' || dataTheme === 'light') return dataTheme;
    return null;
}

function getThemeSnapshot(): Theme {
    return getDocumentTheme() ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function subscribeToTheme(notify: () => void) {
    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', notify);

    return () => {
        observer.disconnect();
        mediaQuery.removeEventListener('change', notify);
    };
}

type MapContextValue = {
    map: MapLibreGL.Map | null;
    mapLib: MapLibreModule | null;
    isLoaded: boolean;
    resolvedTheme: Theme;
};

const MapContext = createContext<MapContextValue | null>(null);

function useMap() {
    const context = useContext(MapContext);
    if (!context) {
        throw new Error('useMap must be used within a Map component');
    }
    return context;
}

function useMapLib() {
    const { mapLib } = useMap();
    if (!mapLib) {
        throw new Error('useMapLib must be used within a Map component');
    }
    return mapLib;
}

/** Map viewport state */
type MapViewport = {
    /** Center coordinates [longitude, latitude] */
    center: [number, number];
    /** Zoom level */
    zoom: number;
    /** Bearing (rotation) in degrees */
    bearing: number;
    /** Pitch (tilt) in degrees */
    pitch: number;
};

type MapStyleOption = string | MapLibreGL.StyleSpecification;

type MapRef = MapLibreGL.Map;

type MapProps = {
    children?: ReactNode;
    /** Additional CSS classes for the map container */
    className?: string;
    /** Custom map styles for light and dark themes. Overrides the default Carto styles. */
    styles?: { light?: MapStyleOption; dark?: MapStyleOption };
    /**
     * Use a transparent, tile-less basemap instead of the default Carto street
     * basemap — a blank canvas. Used alone it renders nothing; add your own
     * layers on top (`<MapGeoJSON>`, `<MapArc>`, markers, etc.). Ideal for data
     * visualizations (choropleths, arcs, dot maps). Globes get a tinted sphere.
     * Ignored when an explicit `styles` prop is provided.
     */
    blank?: boolean;
    /** Map projection type. Use `{ type: "globe" }` for 3D globe view. */
    projection?: MapLibreGL.ProjectionSpecification;
    /**
     * Controlled viewport. When provided with onViewportChange,
     * the map becomes controlled and viewport is driven by this prop.
     */
    viewport?: Partial<MapViewport>;
    /**
     * Callback fired continuously as the viewport changes (pan, zoom, rotate, pitch).
     * Can be used standalone to observe changes, or with `viewport` prop
     * to enable controlled mode where the map viewport is driven by your state.
     */
    onViewportChange?: (viewport: MapViewport) => void;
    /** Show a loading indicator on the map */
    loading?: boolean;
} & Omit<MapLibreGL.MapOptions, 'container' | 'style'>;

function DefaultLoader() {
    return (
        <div className="bg-background/50 absolute inset-0 z-10 flex items-center justify-center">
            <div className="flex gap-1">
                <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full" />
                <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full [animation-delay:150ms]" />
                <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full [animation-delay:300ms]" />
            </div>
        </div>
    );
}

function getViewport(map: MapLibreGL.Map): MapViewport {
    const center = map.getCenter();
    return { center: [center.lng, center.lat], zoom: map.getZoom(), bearing: map.getBearing(), pitch: map.getPitch() };
}

function compactAttribution(lib: MapLibreModule, options?: MapLibreGL.AttributionControlOptions): MapLibreGL.IControl {
    const control = new lib.AttributionControl({ ...options, compact: true });
    const lifetime = new AbortController();
    return {
        onAdd(map) {
            const element = control.onAdd(map);
            if (!(element instanceof HTMLDetailsElement)) return element;

            // Credits can arrive with the first source. Use the native toggle once so MapLibre owns its state.
            const collapse = () => {
                if (!element.open) return;
                const summary = element.querySelector('summary');
                if (!summary) return;
                element.addEventListener('click', (event) => event.stopPropagation(), { once: true });
                summary.click();
            };
            if (element.open) collapse();
            else element.addEventListener('toggle', collapse, { once: true, signal: lifetime.signal });
            return element;
        },
        onRemove() {
            lifetime.abort();
            control.onRemove();
        }
    };
}

const Map = forwardRef<MapRef, MapProps>(function Map(
    { children, className, styles, blank = false, projection, viewport, onViewportChange, loading = false, ...props },
    ref
) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mapLib, setMapLib] = useState<MapLibreModule | null>(null);
    const [mapInstance, setMapInstance] = useState<MapLibreGL.Map | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isStyleLoaded, setIsStyleLoaded] = useState(false);
    const [pendingStyle, setPendingStyle] = useState<MapStyleOption | null>(null);
    const currentStyleRef = useRef<MapStyleOption | null>(null);
    const styleSwapInFlightRef = useRef(false);
    const internalUpdateRef = useRef(false);
    const resolvedTheme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => 'light' as const);

    const isControlled = viewport !== undefined && onViewportChange !== undefined;

    const onViewportChangeRef = useRef(onViewportChange);
    onViewportChangeRef.current = onViewportChange;

    const stableStyles = useStableValue(styles);
    const isGlobe = projection?.type === 'globe';

    const mapStyles = useMemo(() => {
        // Explicit styles win. Otherwise `blank` opts into the transparent
        // tile-less basemap; with neither, fall back to the Carto defaults.
        if (stableStyles) {
            return { dark: stableStyles.dark ?? defaultStyles.dark, light: stableStyles.light ?? defaultStyles.light };
        }
        if (blank) {
            const style = isGlobe ? blankGlobeStyle : blankMapStyle;
            return { dark: style, light: style };
        }
        return defaultStyles;
    }, [stableStyles, blank, isGlobe]);

    const initOptionsRef = useRef({ props, viewport, resolvedTheme, mapStyles });
    initOptionsRef.current = { props, viewport, resolvedTheme, mapStyles };

    // Expose the map instance to the parent component
    useImperativeHandle(ref, () => mapInstance as MapLibreGL.Map, [mapInstance]);

    // Initialize the map once maplibre-gl has loaded
    useEffect(() => {
        let cancelled = false;
        let map: MapLibreGL.Map | undefined;

        loadMapLibre()
            .then((lib) => {
                if (cancelled || !containerRef.current) return;

                // Latest props, not the first render's
                const { props, viewport, resolvedTheme, mapStyles } = initOptionsRef.current;
                const { attributionControl } = props;
                const compact = attributionControl !== false && attributionControl?.compact !== false;
                const initialStyle = resolvedTheme === 'dark' ? mapStyles.dark : mapStyles.light;
                currentStyleRef.current = initialStyle;

                // Create the map (no painter means WebGL2 is unavailable)
                const instance = new lib.Map({
                    container: containerRef.current,
                    style: initialStyle,
                    renderWorldCopies: false,
                    ...props,
                    attributionControl: compact ? false : attributionControl,
                    ...viewport
                });
                if (!instance.painter) throw new lib.GPUInitializationError({}, null);
                map = instance;

                if (compact) instance.addControl(compactAttribution(lib, attributionControl), 'bottom-right');

                // Track load state
                instance.on('load', () => setIsLoaded(true));
                instance.on('style.load', () => {
                    styleSwapInFlightRef.current = false;
                    setIsStyleLoaded(true);
                });
                // Skip viewport changes triggered by internal updates
                instance.on('move', () => {
                    if (internalUpdateRef.current) return;
                    onViewportChangeRef.current?.(getViewport(instance));
                });

                // set values for context
                setMapLib(lib);
                setMapInstance(instance);
            })
            // Rethrow during render so an error boundary catches it
            .catch((error: unknown) => {
                if (cancelled) return;
                setMapInstance(() => {
                    throw error;
                });
            });

        return () => {
            cancelled = true;
            if (!map) return;
            map.remove();
            setIsLoaded(false);
            setIsStyleLoaded(false);
            setMapInstance(null);
        };
    }, []);

    // Sync controlled viewport to map
    useEffect(() => {
        if (!mapInstance || !isControlled || !viewport) return;
        if (mapInstance.isMoving()) return;

        const current = getViewport(mapInstance);
        const next = {
            center: viewport.center ?? current.center,
            zoom: viewport.zoom ?? current.zoom,
            bearing: viewport.bearing ?? current.bearing,
            pitch: viewport.pitch ?? current.pitch
        };

        if (
            next.center[0] === current.center[0] &&
            next.center[1] === current.center[1] &&
            next.zoom === current.zoom &&
            next.bearing === current.bearing &&
            next.pitch === current.pitch
        ) {
            return;
        }

        internalUpdateRef.current = true;
        mapInstance.jumpTo(next);
        internalUpdateRef.current = false;
    }, [mapInstance, isControlled, viewport]);

    // Handle style change: close the gate (so layer children tear down and
    // re-add on the incoming style) - the swap itself is staged to the effect below.
    useEffect(() => {
        if (!mapInstance) return;

        const newStyle = resolvedTheme === 'dark' ? mapStyles.dark : mapStyles.light;

        if (currentStyleRef.current === newStyle) return;

        currentStyleRef.current = newStyle;
        setIsStyleLoaded(false);
        setPendingStyle(newStyle);
    }, [mapInstance, resolvedTheme, mapStyles]);

    useEffect(() => {
        if (!mapInstance || !pendingStyle) return;

        setPendingStyle(null);
        styleSwapInFlightRef.current = true;
        // Full reload (no diff) so `style.load` fires deterministically. A
        // successful diff would never fire it, leaving isStyleLoaded stuck false.
        mapInstance.setStyle(pendingStyle, { diff: false });
    }, [mapInstance, pendingStyle]);

    // Sync projection when the prop changes after mount.
    useEffect(() => {
        if (!mapInstance || !isStyleLoaded || !projection) return;
        if (styleSwapInFlightRef.current) return;
        mapInstance.setProjection(projection);
    }, [mapInstance, isStyleLoaded, projection]);

    const contextValue = useMemo(
        () => ({ map: mapInstance, mapLib, isLoaded: isLoaded && isStyleLoaded, resolvedTheme }),
        [mapInstance, mapLib, isLoaded, isStyleLoaded, resolvedTheme]
    );

    return (
        <MapContext.Provider value={contextValue}>
            <div ref={containerRef} data-slot="map" className={cn('relative h-full w-full', className)}>
                {(!isLoaded || loading) && <DefaultLoader />}
                {/* SSR-safe: children render only when map is loaded on client */}
                {mapInstance && children}
            </div>
        </MapContext.Provider>
    );
});

type MapMarkerProps = {
    /** Longitude coordinate for marker position */
    longitude: number;
    /** Latitude coordinate for marker position */
    latitude: number;
    popup: ReactNode;
    children: ReactNode;
};

function MapMarker({ longitude, latitude, children, popup: content }: MapMarkerProps) {
    const { map } = useMap();
    const { Marker, Popup } = useMapLib();

    const [marker] = useState(() =>
        new Marker({ element: document.createElement('div') }).setLngLat([longitude, latitude])
    );
    const [container] = useState(() => document.createElement('div'));
    const [popup] = useState(() => new Popup({ offset: 16, closeButton: false, maxWidth: 'none' }));

    useEffect(() => {
        if (!map) return;

        marker.addTo(map);
        popup.setDOMContent(container);
        marker.setPopup(popup);

        return () => {
            marker.setPopup(null);
            marker.remove();
        };
    }, [map, marker, popup, container]);

    useEffect(() => {
        const current = marker.getLngLat();
        if (current.lng !== longitude || current.lat !== latitude) {
            marker.setLngLat([longitude, latitude]);
        }
    }, [marker, longitude, latitude]);

    return (
        <>
            {createPortal(<div className="relative cursor-pointer">{children}</div>, marker.getElement())}
            {createPortal(
                <div className="bg-popover text-popover-foreground relative max-w-62 rounded-md border p-3 shadow-md animate-in fade-in-0 zoom-in-95 duration-200 ease-out">
                    <PopupCloseButton onClick={() => popup.remove()} />
                    {content}
                </div>,
                container
            )}
        </>
    );
}

function PopupCloseButton({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Close popup"
            className="focus-visible:ring-ring hover:bg-muted text-foreground absolute top-1 right-1 z-10 inline-flex size-5 cursor-pointer items-center justify-center rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset"
        >
            <X className="size-3.5" />
        </button>
    );
}

type MapControlsProps = {
    /** Position of the controls on the map (default: "bottom-right") */
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    /** Show zoom in/out buttons (default: true) */
    showZoom?: boolean;
    /** Show compass button to reset bearing (default: false) */
    showCompass?: boolean;
    /** Show locate button to find user's location (default: false) */
    showLocate?: boolean;
    /** Show fullscreen toggle button (default: false) */
    showFullscreen?: boolean;
    /** Additional CSS classes for the controls container */
    className?: string;
    /** Callback with user coordinates when located */
    onLocate?: (coords: { longitude: number; latitude: number }) => void;
};

const positionClasses = {
    'top-left': 'top-2 left-2',
    'top-right': 'top-2 right-2',
    'bottom-left': 'bottom-2 left-2',
    'bottom-right': 'bottom-10 right-2'
};

function ControlGroup({ children }: { children: React.ReactNode }) {
    return (
        <div className="border-border bg-background [&>button:not(:last-child)]:border-border flex flex-col overflow-hidden rounded-md border shadow-sm [&>button:not(:last-child)]:border-b">
            {children}
        </div>
    );
}

function ControlButton({
    onClick,
    label,
    children,
    disabled = false
}: {
    onClick: () => void;
    label: string;
    children: React.ReactNode;
    disabled?: boolean;
}) {
    return (
        <button
            onClick={onClick}
            aria-label={label}
            type="button"
            className={cn(
                'flex size-8 items-center justify-center transition-colors',
                'first:rounded-t-md last:rounded-b-md',
                'hover:bg-accent dark:hover:bg-accent/40',
                'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset',
                'disabled:pointer-events-none disabled:opacity-50'
            )}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

function MapControls({
    position = 'bottom-right',
    showZoom = true,
    showCompass = false,
    showLocate = false,
    showFullscreen = false,
    className,
    onLocate
}: MapControlsProps) {
    const { map } = useMap();
    const [waitingForLocation, setWaitingForLocation] = useState(false);

    const handleZoomIn = useCallback(() => {
        map?.zoomTo(map.getZoom() + 1, { duration: 300 });
    }, [map]);

    const handleZoomOut = useCallback(() => {
        map?.zoomTo(map.getZoom() - 1, { duration: 300 });
    }, [map]);

    const handleResetBearing = useCallback(() => {
        map?.resetNorthPitch({ duration: 300 });
    }, [map]);

    const handleLocate = useCallback(() => {
        if (!('geolocation' in navigator)) return;
        setWaitingForLocation(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const coords = { longitude: pos.coords.longitude, latitude: pos.coords.latitude };
                map?.flyTo({ center: [coords.longitude, coords.latitude], zoom: 14, duration: 1500 });
                onLocate?.(coords);
                setWaitingForLocation(false);
            },
            (error) => {
                console.error('Error getting location:', error);
                setWaitingForLocation(false);
            },
            // Without a timeout the spec default is Infinity: a dismissed permission
            // prompt would leave the button disabled forever.
            { timeout: 10_000 }
        );
    }, [map, onLocate]);

    const handleFullscreen = useCallback(() => {
        const container = map?.getContainer();
        if (!container) return;
        if (document.fullscreenElement) {
            void document.exitFullscreen();
        } else {
            void container.requestFullscreen();
        }
    }, [map]);

    return (
        <div className={cn('absolute z-10 flex flex-col gap-1.5', positionClasses[position], className)}>
            {showZoom && (
                <ControlGroup>
                    <ControlButton onClick={handleZoomIn} label="Zoom in">
                        <Plus className="size-4" />
                    </ControlButton>
                    <ControlButton onClick={handleZoomOut} label="Zoom out">
                        <Minus className="size-4" />
                    </ControlButton>
                </ControlGroup>
            )}
            {showCompass && (
                <ControlGroup>
                    <CompassButton onClick={handleResetBearing} />
                </ControlGroup>
            )}
            {showLocate && (
                <ControlGroup>
                    <ControlButton onClick={handleLocate} label="Find my location" disabled={waitingForLocation}>
                        {waitingForLocation ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Locate className="size-4" />
                        )}
                    </ControlButton>
                </ControlGroup>
            )}
            {showFullscreen && (
                <ControlGroup>
                    <ControlButton onClick={handleFullscreen} label="Toggle fullscreen">
                        <Maximize className="size-4" />
                    </ControlButton>
                </ControlGroup>
            )}
        </div>
    );
}

function CompassButton({ onClick }: { onClick: () => void }) {
    const { map } = useMap();
    const compassRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!map || !compassRef.current) return;

        const compass = compassRef.current;

        const updateRotation = () => {
            const bearing = map.getBearing();
            const pitch = map.getPitch();
            compass.style.transform = `rotateX(${pitch}deg) rotateZ(${-bearing}deg)`;
        };

        map.on('rotate', updateRotation);
        map.on('pitch', updateRotation);
        updateRotation();

        return () => {
            map.off('rotate', updateRotation);
            map.off('pitch', updateRotation);
        };
    }, [map]);

    return (
        <ControlButton onClick={onClick} label="Reset bearing to north">
            <svg ref={compassRef} viewBox="0 0 24 24" className="size-5" style={{ transformStyle: 'preserve-3d' }}>
                <path d="M12 2L16 12H12V2Z" className="fill-red-500" />
                <path d="M12 2L8 12H12V2Z" className="fill-red-300" />
                <path d="M12 22L16 12H12V22Z" className="fill-muted-foreground/60" />
                <path d="M12 22L8 12H12V22Z" className="fill-muted-foreground/30" />
            </svg>
        </ControlButton>
    );
}

const EMPTY_COORDINATES: [number, number][] = [];

type MapRouteProps = { coordinates: [number, number][]; onClick?: () => void; interactive?: boolean };

function MapRoute({ coordinates: coordinatesProp, onClick, interactive = true }: MapRouteProps) {
    const { map, isLoaded } = useMap();
    const id = useId();
    const sourceId = `route-source-${id}`;
    const layerId = `route-layer-${id}`;

    // Callers often pass `data?.coordinates ?? []`, a fresh array each render.
    // Collapse empties to one shared instance so nothing downstream re-runs.
    const coordinates = coordinatesProp.length > 0 ? coordinatesProp : EMPTY_COORDINATES;

    // Add source and layer on mount
    useEffect(() => {
        if (!isLoaded || !map) return;

        map.addSource(sourceId, {
            type: 'geojson',
            data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } }
        });

        map.addLayer({
            id: layerId,
            type: 'line',
            source: sourceId,
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#4285F4', 'line-width': 3, 'line-opacity': 0.8 }
        });

        return () => {
            try {
                if (map.getLayer(layerId)) map.removeLayer(layerId);
                if (map.getSource(sourceId)) map.removeSource(sourceId);
            } catch {
                // ignore
            }
        };
    }, [isLoaded, map, sourceId, layerId]);

    // When coordinates change, update the source data
    useEffect(() => {
        if (!isLoaded || !map) return;

        const source = map.getSource(sourceId) as MapLibreGL.GeoJSONSource;
        if (source) {
            void source.setData({
                type: 'Feature',
                properties: {},
                geometry: { type: 'LineString', coordinates: coordinates.length < 2 ? [] : coordinates }
            });
        }
    }, [isLoaded, map, coordinates, sourceId]);

    // Handle click and hover events
    useEffect(() => {
        if (!isLoaded || !map || !interactive) return;

        const handleClick = () => {
            onClick?.();
        };
        const handleMouseEnter = () => {
            map.getCanvas().style.cursor = 'pointer';
        };
        const handleMouseLeave = () => {
            map.getCanvas().style.cursor = '';
        };

        map.on('click', layerId, handleClick);
        map.on('mouseenter', layerId, handleMouseEnter);
        map.on('mouseleave', layerId, handleMouseLeave);

        return () => {
            map.off('click', layerId, handleClick);
            map.off('mouseenter', layerId, handleMouseEnter);
            map.off('mouseleave', layerId, handleMouseLeave);
        };
    }, [isLoaded, map, layerId, onClick, interactive]);

    return null;
}

type MapGeoJSONData<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties> =
    GeoJSON.FeatureCollection<GeoJSON.Geometry, P> | GeoJSON.Feature<GeoJSON.Geometry, P> | GeoJSON.Geometry | string;

type MapFillPaint = NonNullable<MapLibreGL.FillLayerSpecification['paint']>;
type MapLinePaint = NonNullable<MapLibreGL.LineLayerSpecification['paint']>;

/** A rendered feature with strongly-typed `properties`. */
type MapGeoJSONFeature<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties> = Omit<
    MapLibreGL.MapGeoJSONFeature,
    'properties'
> & { properties: P };

/** Event payload passed to MapGeoJSON interaction callbacks. */
type MapGeoJSONEvent<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties> = {
    /** The feature under the cursor, with its typed GeoJSON properties. */
    feature: MapGeoJSONFeature<P>;
    /** Longitude of the cursor at the time of the event. */
    longitude: number;
    /** Latitude of the cursor at the time of the event. */
    latitude: number;
    /** The underlying MapLibre mouse event for advanced use cases. */
    originalEvent: MapLibreGL.MapLayerMouseEvent;
};

type MapGeoJSONProps<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties> = {
    /** GeoJSON data (FeatureCollection, Feature, Geometry) or a URL to fetch it from. */
    data: MapGeoJSONData<P>;
    /** Optional unique identifier prefix for the source/layers. Auto-generated if not provided. */
    id?: string;
    /**
     * Feature property to promote to the feature `id`. Required for hover
     * feature-state (`fillHoverPaint`) and stable `onHover`/`onClick` payloads.
     */
    promoteId?: string;
    /**
     * Paint for the polygon fill layer. Merged on top of a theme-aware monochrome
     * surface tone (`fill-color`). Pass `false` to omit the fill layer entirely
     * (e.g. outlines only).
     */
    fillPaint?: MapFillPaint | false;
    /**
     * Paint for the outline layer. Merged on top of a hairline default
     * (`line-color` = a near-surface neutral, `line-width` = 0.5) for thin
     * separators. Override `line-color` if your container differs, or pass
     * `false` to omit the layer.
     */
    linePaint?: MapLinePaint | false;
    /**
     * Paint merged onto the fill layer for the feature under the cursor, applied
     * as a `case` expression keyed on hover feature-state. Requires `promoteId`.
     */
    fillHoverPaint?: MapFillPaint;
    /** Callback when a feature is clicked. */
    onClick?: (e: MapGeoJSONEvent<P>) => void;
    /** Callback fired when the hovered feature changes; `null` when the cursor leaves. */
    onHover?: (e: MapGeoJSONEvent<P> | null) => void;
    /** Whether features respond to mouse events (default: false). */
    interactive?: boolean;
    /** Optional MapLibre layer id to insert the layers before (z-order control). */
    beforeId?: string;
};

// Monochrome defaults: a neutral-gray fill (hex of the grayscale chart tokens)
// with a fixed near-surface line for thin separators. Colors are hardcoded (not
// theme tokens), tuned for a typical light/dark surface. Override via
// `fillPaint` / `linePaint`.
const GEOJSON_DEFAULT_COLORS = {
    light: { fill: '#d4d4d4', line: '#ffffff' },
    dark: { fill: '#404040', line: '#171717' }
} satisfies Record<Theme, { fill: string; line: string }>;

/**
 * Renders arbitrary GeoJSON as fill + outline layers on the map. Composes like
 * `MapRoute` / `MapArc` — drop it inside `<Map>` (typically with `blank`) for
 * choropleths and region/data maps. For full control over expressions and
 * multiple layers, manage layers directly via `useMap()` instead.
 */
function MapGeoJSON<P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties>({
    data,
    id: propId,
    promoteId,
    fillPaint,
    linePaint,
    fillHoverPaint,
    onClick,
    onHover,
    interactive = false,
    beforeId
}: MapGeoJSONProps<P>) {
    const { map, isLoaded, resolvedTheme } = useMap();
    const autoId = useId();
    const id = propId ?? autoId;
    const sourceId = `geojson-source-${id}`;
    const fillLayerId = `geojson-fill-${id}`;
    const lineLayerId = `geojson-line-${id}`;

    const defaults = GEOJSON_DEFAULT_COLORS[resolvedTheme];

    const showFill = fillPaint !== false;
    const showLine = linePaint !== false;

    const mergedFillPaint = useMemo(
        () => mergeHoverPaint({ 'fill-color': defaults.fill, ...fillPaint }, fillHoverPaint),
        [defaults.fill, fillPaint, fillHoverPaint]
    );
    const mergedLinePaint = useMemo(
        () => ({ 'line-color': defaults.line, 'line-width': 0.5, ...linePaint }),
        [defaults.line, linePaint]
    );
    const latestRef = useRef({ onClick, onHover });
    latestRef.current = { onClick, onHover };

    // Add source on mount.
    useEffect(() => {
        if (!isLoaded || !map) return;

        map.addSource(sourceId, { type: 'geojson', data, ...(promoteId && { promoteId }) });

        return () => {
            try {
                if (map.getLayer(lineLayerId)) map.removeLayer(lineLayerId);
                if (map.getLayer(fillLayerId)) map.removeLayer(fillLayerId);
                if (map.getSource(sourceId)) map.removeSource(sourceId);
            } catch {
                // style may be mid-reload
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoaded, map]);

    // Sync data when it changes.
    useEffect(() => {
        if (!isLoaded || !map) return;
        const source = map.getSource<MapLibreGL.GeoJSONSource>(sourceId);
        void source?.setData(data);
    }, [isLoaded, map, data, sourceId]);

    // Sync layers and paint when visibility or styling changes.
    useEffect(() => {
        if (!isLoaded || !map) return;

        const source = map.getSource(sourceId);
        if (!source) return;

        if (showFill && !map.getLayer(fillLayerId)) {
            map.addLayer({ id: fillLayerId, type: 'fill', source: sourceId, paint: mergedFillPaint }, beforeId);
        } else if (!showFill && map.getLayer(fillLayerId)) {
            map.removeLayer(fillLayerId);
        }

        if (showLine && !map.getLayer(lineLayerId)) {
            map.addLayer({ id: lineLayerId, type: 'line', source: sourceId, paint: mergedLinePaint }, beforeId);
        } else if (!showLine && map.getLayer(lineLayerId)) {
            map.removeLayer(lineLayerId);
        }

        if (showFill && map.getLayer(fillLayerId)) {
            for (const [key, value] of Object.entries(mergedFillPaint)) {
                map.setPaintProperty(fillLayerId, key as keyof MapFillPaint, value);
            }
        }
        if (showLine && map.getLayer(lineLayerId)) {
            for (const [key, value] of Object.entries(mergedLinePaint)) {
                map.setPaintProperty(lineLayerId, key as keyof MapLinePaint, value);
            }
        }
    }, [
        isLoaded,
        map,
        sourceId,
        fillLayerId,
        lineLayerId,
        showFill,
        showLine,
        mergedFillPaint,
        mergedLinePaint,
        beforeId
    ]);

    // Interaction handlers (bound to the fill layer).
    useEffect(() => {
        if (!isLoaded || !map || !interactive || !showFill) return;

        let hoveredId: string | number | null = null;

        const setHover = (next: string | number | null) => {
            if (next === hoveredId) return;
            const sourceExists = Boolean(map.getSource(sourceId));
            if (hoveredId != null && sourceExists) {
                map.setFeatureState({ source: sourceId, id: hoveredId }, { hover: false });
            }
            hoveredId = next;
            if (next != null && sourceExists) {
                map.setFeatureState({ source: sourceId, id: next }, { hover: true });
            }
        };

        const handleMouseMove = (e: MapLibreGL.MapLayerMouseEvent) => {
            const feature = e.features?.[0];
            if (!feature) return;
            map.getCanvas().style.cursor = 'pointer';

            const featureId = feature.id;
            if (featureId === hoveredId) return;
            setHover(featureId ?? null);
            latestRef.current.onHover?.({
                feature: feature as unknown as MapGeoJSONFeature<P>,
                longitude: e.lngLat.lng,
                latitude: e.lngLat.lat,
                originalEvent: e
            });
        };

        const handleMouseLeave = () => {
            setHover(null);
            map.getCanvas().style.cursor = '';
            latestRef.current.onHover?.(null);
        };

        const handleClick = (e: MapLibreGL.MapLayerMouseEvent) => {
            const feature = e.features?.[0];
            if (!feature) return;
            latestRef.current.onClick?.({
                feature: feature as unknown as MapGeoJSONFeature<P>,
                longitude: e.lngLat.lng,
                latitude: e.lngLat.lat,
                originalEvent: e
            });
        };

        map.on('mousemove', fillLayerId, handleMouseMove);
        map.on('mouseleave', fillLayerId, handleMouseLeave);
        map.on('click', fillLayerId, handleClick);

        return () => {
            map.off('mousemove', fillLayerId, handleMouseMove);
            map.off('mouseleave', fillLayerId, handleMouseLeave);
            map.off('click', fillLayerId, handleClick);
            setHover(null);
            map.getCanvas().style.cursor = '';
        };
    }, [isLoaded, map, fillLayerId, sourceId, interactive, showFill]);

    return null;
}

/** A single arc to render inside <MapArc data={...}>. */
type MapArcDatum = {
    /** Unique identifier for selection. */
    id: string | number;
    /** Start coordinate as [longitude, latitude]. */
    from: [number, number];
    /** End coordinate as [longitude, latitude]. */
    to: [number, number];
};

type MapArcLinePaint = NonNullable<MapLibreGL.LineLayerSpecification['paint']>;
type MapArcLineLayout = NonNullable<MapLibreGL.LineLayerSpecification['layout']>;

type MapArcProps<T extends MapArcDatum = MapArcDatum> = {
    /** Array of arcs to render. Each arc must have a unique `id`. */
    data: readonly T[];
    /**
     * How far each arc bows away from a straight line. `0` renders straight
     * lines; higher values bend further. Negative values bend to the opposite
     * side. Arcs are computed as a quadratic Bézier in lng/lat space; the
     * destination longitude is unwrapped relative to the origin so that arcs
     * cross the antimeridian via the shorter great-circle direction. (default: 0.2)
     */
    curvature?: number;
    onClick?: (arc: T) => void;
    /** Whether arcs respond to mouse events (default: true). */
    interactive?: boolean;
};

const DEFAULT_ARC_CURVATURE = 0.2;
const ARC_SEGMENTS = 64;
const ARC_HIT_WIDTH = 12;

const DEFAULT_ARC_PAINT: MapArcLinePaint = { 'line-color': '#4285F4', 'line-width': 2, 'line-opacity': 0.85 };

const DEFAULT_ARC_LAYOUT: MapArcLineLayout = { 'line-join': 'round', 'line-cap': 'round' };

function buildArcCoordinates(from: [number, number], to: [number, number], curvature: number): [number, number][] {
    const [x0, y0] = from;
    const [xTo, y2] = to;
    // Unwrap the destination longitude so |dx| <= 180. This makes arcs that
    // straddle the antimeridian (e.g. Tokyo -> San Francisco) bow the short way
    // across the Pacific instead of the long way around the globe. Resulting
    // longitudes may fall outside [-180, 180]; MapLibre renders them correctly
    // on the globe projection, and on mercator when world copies are enabled.
    const rawDx = xTo - x0;
    const x2 = rawDx > 180 ? xTo - 360 : rawDx < -180 ? xTo + 360 : xTo;
    const dx = x2 - x0;
    const dy = y2 - y0;
    const distance = Math.hypot(dx, dy);

    if (distance === 0 || curvature === 0) return [from, [x2, y2]];

    const mx = (x0 + x2) / 2;
    const my = (y0 + y2) / 2;
    const nx = -dy / distance;
    const ny = dx / distance;
    const offset = distance * curvature;
    const cx = mx + nx * offset;
    const cy = my + ny * offset;

    const points: [number, number][] = [];
    for (let i = 0; i <= ARC_SEGMENTS; i += 1) {
        const t = i / ARC_SEGMENTS;
        const inv = 1 - t;
        const x = inv * inv * x0 + 2 * inv * t * cx + t * t * x2;
        const y = inv * inv * y0 + 2 * inv * t * cy + t * t * y2;
        points.push([x, y]);
    }
    return points;
}

function MapArc<T extends MapArcDatum = MapArcDatum>({
    data,
    curvature = DEFAULT_ARC_CURVATURE,
    onClick,
    interactive = true
}: MapArcProps<T>) {
    const { map, isLoaded } = useMap();
    const id = useId();
    const sourceId = `arc-source-${id}`;
    const layerId = `arc-layer-${id}`;
    const hitLayerId = `arc-hit-layer-${id}`;

    const geoJSON = useMemo<GeoJSON.FeatureCollection<GeoJSON.LineString>>(
        () => ({
            type: 'FeatureCollection',
            features: data.map((arc) => {
                const { from, to, ...properties } = arc;
                return {
                    type: 'Feature',
                    properties,
                    geometry: { type: 'LineString', coordinates: buildArcCoordinates(from, to, curvature) }
                };
            })
        }),
        [data, curvature]
    );

    const latestRef = useRef({ data, onClick });
    latestRef.current = { data, onClick };

    // Add source and layers on mount.
    useEffect(() => {
        if (!isLoaded || !map) return;

        map.addSource(sourceId, { type: 'geojson', data: geoJSON, promoteId: 'id' });

        map.addLayer({
            id: hitLayerId,
            type: 'line',
            source: sourceId,
            layout: DEFAULT_ARC_LAYOUT,
            paint: { 'line-color': 'rgba(0, 0, 0, 0)', 'line-width': ARC_HIT_WIDTH, 'line-opacity': 1 }
        });

        map.addLayer({
            id: layerId,
            type: 'line',
            source: sourceId,
            layout: DEFAULT_ARC_LAYOUT,
            paint: DEFAULT_ARC_PAINT
        });

        return () => {
            try {
                if (map.getLayer(layerId)) map.removeLayer(layerId);
                if (map.getLayer(hitLayerId)) map.removeLayer(hitLayerId);
                if (map.getSource(sourceId)) map.removeSource(sourceId);
            } catch {
                // ignore
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoaded, map]);

    // Sync features when data or curvature changes.
    useEffect(() => {
        if (!isLoaded || !map) return;
        const source = map.getSource<MapLibreGL.GeoJSONSource>(sourceId);
        void source?.setData(geoJSON);
    }, [isLoaded, map, geoJSON, sourceId]);

    // Interaction handlers
    useEffect(() => {
        if (!isLoaded || !map || !interactive) return;

        const handleMouseEnter = () => {
            map.getCanvas().style.cursor = 'pointer';
        };

        const handleMouseLeave = () => {
            map.getCanvas().style.cursor = '';
        };

        const handleClick = (e: MapLibreGL.MapLayerMouseEvent) => {
            const featureId = e.features?.[0]?.id;
            if (featureId == null) return;
            const arc = latestRef.current.data.find((item) => String(item.id) === String(featureId));
            if (arc) latestRef.current.onClick?.(arc);
        };

        map.on('mouseenter', hitLayerId, handleMouseEnter);
        map.on('mouseleave', hitLayerId, handleMouseLeave);
        map.on('click', hitLayerId, handleClick);

        return () => {
            map.off('mouseenter', hitLayerId, handleMouseEnter);
            map.off('mouseleave', hitLayerId, handleMouseLeave);
            map.off('click', hitLayerId, handleClick);
            handleMouseLeave();
        };
    }, [isLoaded, map, hitLayerId, interactive]);

    return null;
}

type MapClusterLayerProps = {
    data: GeoJSON.FeatureCollection<GeoJSON.Point, { id: string }>;
    /** Maximum zoom level to cluster points on (default: 14) */
    clusterMaxZoom?: number;
    /** Radius of each cluster when clustering points in pixels (default: 50) */
    clusterRadius?: number;
    /** Callback when an unclustered point is clicked */
    onPointClick?: (id: string) => void;
    interactive: boolean;
};

const clusterColors = ['#3b82f6', '#1d4ed8', '#1e3a8a'] as const;
const clusterThresholds = [100, 750] as const;

function listenForLayerClick(
    map: MapLibreGL.Map,
    layer: string,
    click: (event: MapLibreGL.MapLayerMouseEvent) => void
) {
    let hovered = false;
    const enter = () => {
        hovered = true;
        map.getCanvas().style.cursor = 'pointer';
    };
    const leave = () => {
        hovered = false;
        map.getCanvas().style.cursor = '';
    };
    map.on('click', layer, click);
    map.on('mouseenter', layer, enter);
    map.on('mouseleave', layer, leave);
    return () => {
        map.off('click', layer, click);
        map.off('mouseenter', layer, enter);
        map.off('mouseleave', layer, leave);
        if (hovered) leave();
    };
}

function MapClusterLayer({
    data,
    clusterMaxZoom = 14,
    clusterRadius = 50,
    onPointClick,
    interactive
}: MapClusterLayerProps) {
    const { map, isLoaded } = useMap();
    const id = useId();
    const sourceId = `cluster-source-${id}`;
    const clusterLayerId = `clusters-${id}`;
    const clusterCountLayerId = `cluster-count-${id}`;
    const unclusteredLayerId = `unclustered-point-${id}`;

    // Add source and layers on mount
    useEffect(() => {
        if (!isLoaded || !map) return;

        // Add clustered GeoJSON source
        map.addSource(sourceId, { type: 'geojson', data, cluster: true, clusterMaxZoom, clusterRadius });

        // Add cluster circles layer
        map.addLayer({
            id: clusterLayerId,
            type: 'circle',
            source: sourceId,
            filter: ['has', 'point_count'],
            paint: {
                'circle-color': [
                    'step',
                    ['get', 'point_count'],
                    clusterColors[0],
                    clusterThresholds[0],
                    clusterColors[1],
                    clusterThresholds[1],
                    clusterColors[2]
                ],
                'circle-radius': [
                    'step',
                    ['get', 'point_count'],
                    20,
                    clusterThresholds[0],
                    30,
                    clusterThresholds[1],
                    40
                ],
                'circle-stroke-width': 0.75,
                'circle-stroke-color': '#fff',
                'circle-opacity': 0.85
            }
        });

        // Add cluster count text layer
        map.addLayer({
            id: clusterCountLayerId,
            type: 'symbol',
            source: sourceId,
            filter: ['has', 'point_count'],
            layout: { 'text-field': '{point_count_abbreviated}', 'text-font': ['Open Sans Semibold'], 'text-size': 12 },
            paint: { 'text-color': '#fff' }
        });

        // Add unclustered point layer
        map.addLayer({
            id: unclusteredLayerId,
            type: 'circle',
            source: sourceId,
            filter: ['!', ['has', 'point_count']],
            paint: {
                'circle-color': '#3b82f6',
                'circle-radius': 5,
                'circle-stroke-width': 2,
                'circle-stroke-color': '#fff'
            }
        });

        return () => {
            try {
                if (map.getLayer(clusterCountLayerId)) map.removeLayer(clusterCountLayerId);
                if (map.getLayer(unclusteredLayerId)) map.removeLayer(unclusteredLayerId);
                if (map.getLayer(clusterLayerId)) map.removeLayer(clusterLayerId);
                if (map.getSource(sourceId)) map.removeSource(sourceId);
            } catch {
                // ignore
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoaded, map, sourceId]);

    useEffect(() => {
        if (!isLoaded || !map) return;

        const source = map.getSource(sourceId) as MapLibreGL.GeoJSONSource;
        if (source) {
            void source.setData(data);
        }
    }, [isLoaded, map, data, sourceId]);

    useEffect(() => {
        if (!isLoaded || !map || !interactive) return;
        let active = true;

        const handleClusterClick = async (event: MapLibreGL.MapLayerMouseEvent) => {
            const feature = event.features?.[0];
            if (feature?.geometry.type !== 'Point') return;
            const clusterId: unknown = feature.properties?.cluster_id;
            const source = map.getSource<MapLibreGL.GeoJSONSource>(sourceId);
            if (!source || typeof clusterId !== 'number') return;
            const [lng, lat] = feature.geometry.coordinates;
            const zoom = await source.getClusterExpansionZoom(clusterId);
            if (active) map.easeTo({ center: [lng, lat], zoom });
        };

        const unsubscribe = listenForLayerClick(map, clusterLayerId, (event) => {
            void handleClusterClick(event).catch((error: unknown) => {
                if (active) console.error('Failed to expand map cluster:', error);
            });
        });
        return () => {
            active = false;
            unsubscribe();
        };
    }, [isLoaded, map, clusterLayerId, sourceId, interactive]);

    useEffect(() => {
        if (!isLoaded || !map || !interactive || !onPointClick) return;
        return listenForLayerClick(map, unclusteredLayerId, (event) => {
            const id: unknown = event.features?.[0]?.properties?.id;
            if (typeof id === 'string') onPointClick(id);
        });
    }, [isLoaded, map, unclusteredLayerId, interactive, onPointClick]);

    return null;
}

export { Map, useMap, MapMarker, MapControls, MapRoute, MapArc, MapGeoJSON, MapClusterLayer };

export type {
    MapRef,
    MapViewport,
    MapStyleOption,
    MapArcDatum,
    MapGeoJSONData,
    MapGeoJSONFeature,
    MapGeoJSONEvent,
    MapProps,
    MapMarkerProps,
    MapControlsProps,
    MapArcProps,
    MapGeoJSONProps,
    MapClusterLayerProps
};
