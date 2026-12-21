import { beforeEach, expect, it, vi } from 'bun:test';

import { createExpression } from '@maplibre/maplibre-gl-style-spec';
import userEvent from '@testing-library/user-event';
import type { FeatureCollection, Polygon } from 'geojson';
import { useState } from 'react';

import type { MapMarker } from '../src/lib/maps/types';
import { ArcMap } from '../src/ui/arc-map';
import { ClusterMap } from '../src/ui/cluster-map';
import { Map as ViewMap, MapGeoJSON } from '../src/ui/map';
import { RouteMap } from '../src/ui/route-map';
import { StreetMap } from '../src/ui/street-map';
import { actAsync, withMounted } from './render';

type Layer = { id: string; type: string; source: string; paint: Record<string, unknown> };
type Source = {
    data: FeatureCollection<Polygon, { name: string }>;
    setData: (data: FeatureCollection<Polygon, { name: string }>) => Promise<void>;
    getClusterExpansionZoom?: (id: number) => Promise<number>;
};
type Listener = (event?: unknown) => void;
type Engine = {
    removed: boolean;
    styles: unknown[];
    layers: Map<string, Layer>;
    sources: Map<string, Source>;
    listeners: Map<string, Set<Listener>>;
    getCenter: () => { lng: number; lat: number };
    getZoom: () => number;
    getCanvas: () => HTMLCanvasElement;
    fire: (event: string, layer?: string, value?: unknown) => void;
};

const engines = vi.hoisted(() => ({ maps: [] as Engine[], failNext: false }));

// Replace only the WebGL engine; mapcn's layer lifecycle and the application selection remain real.
void vi.mock('maplibre-gl', () => ({
    AttributionControl: class {
        element = document.createElement('details');
        constructor({ customAttribution }: { customAttribution?: string }) {
            const summary = document.createElement('summary');
            summary.textContent = 'Attribution';
            this.element.append(summary);
            if (customAttribution) {
                this.element.append(customAttribution);
                this.element.open = true;
            }
        }
        onAdd() {
            return this.element;
        }
        onRemove() {
            this.element.remove();
        }
    },
    getWorkerUrl: () => 'bundled-worker',
    Map: class implements Engine {
        painter = {};
        removed = false;
        styles: unknown[];
        layers = new Map<string, Layer>();
        sources = new Map<string, Source>();
        listeners = new Map<string, Set<Listener>>();
        canvas = document.createElement('canvas');
        center: [number, number];
        zoom: number;

        container: HTMLElement;
        controls: { onRemove: () => void }[] = [];
        constructor(options: { center: [number, number]; zoom: number; style: unknown; container: HTMLElement }) {
            if (engines.failNext) {
                engines.failNext = false;
                throw new Error('WebGL initialization failed');
            }
            this.center = options.center;
            this.container = options.container;
            this.zoom = options.zoom;
            this.styles = [options.style];
            engines.maps.push(this);
        }
        addControl(control: { onAdd: () => HTMLElement; onRemove: () => void }) {
            this.controls.push(control);
            this.container.append(control.onAdd());
        }
        on(event: string, layer: string | Listener, callback?: Listener) {
            const key = typeof layer === 'string' ? `${event}:${layer}` : event;
            const listener = typeof layer === 'string' ? callback : layer;
            if (!listener) throw new Error('Expected map listener');
            const listeners = this.listeners.get(key) ?? new Set<Listener>();
            listeners.add(listener);
            this.listeners.set(key, listeners);
            return this;
        }
        off(event: string, layer: string | Listener, callback?: Listener) {
            const key = typeof layer === 'string' ? `${event}:${layer}` : event;
            const listener = typeof layer === 'string' ? callback : layer;
            if (listener) this.listeners.get(key)?.delete(listener);
            return this;
        }
        fire(event: string, layer?: string, value?: unknown) {
            for (const listener of this.listeners.get(layer ? `${event}:${layer}` : event) ?? []) listener(value);
        }
        addSource(id: string, options: { data: Source['data'] }) {
            const source: Source = {
                data: options.data,
                setData: (data) => {
                    source.data = data;
                    return Promise.resolve();
                }
            };
            this.sources.set(id, source);
        }
        getSource(id: string) {
            return this.sources.get(id);
        }
        removeSource(id: string) {
            this.sources.delete(id);
        }
        addLayer(layer: Layer) {
            this.layers.set(layer.id, layer);
        }
        getLayer(id: string) {
            return this.layers.get(id);
        }
        removeLayer(id: string) {
            this.layers.delete(id);
        }
        setPaintProperty(id: string, name: string, value: unknown) {
            const layer = this.layers.get(id);
            if (!layer) throw new Error('Expected live map layer');
            layer.paint[name] = value;
        }
        getCenter() {
            return { lng: this.center[0], lat: this.center[1] };
        }
        getZoom() {
            return this.zoom;
        }
        getCanvas() {
            return this.canvas;
        }
        easeTo(options: { center: [number, number]; zoom: number }) {
            this.center = options.center;
            this.zoom = options.zoom;
        }
        stop() {}
        setProjection() {}
        setStyle(style: unknown) {
            this.styles.push(style);
            this.fire('style.load');
        }
        remove() {
            for (const control of this.controls) control.onRemove();
            this.removed = true;
            this.layers.clear();
            this.sources.clear();
            this.listeners.clear();
        }
    }
}));

beforeEach(() => {
    engines.maps.length = 0;
    engines.failNext = false;
});

const geography: Source['data'] = {
    type: 'FeatureCollection',
    features: [
        {
            type: 'Feature',
            id: 12,
            properties: { name: 'West' },
            geometry: {
                type: 'Polygon',
                coordinates: [
                    [
                        [-20, 0],
                        [-20, 20],
                        [0, 20],
                        [0, 0],
                        [-20, 0]
                    ]
                ]
            }
        },
        {
            type: 'Feature',
            id: 'east',
            properties: { name: 'East' },
            geometry: {
                type: 'Polygon',
                coordinates: [
                    [
                        [20, 0],
                        [20, 20],
                        [40, 20],
                        [40, 0],
                        [20, 0]
                    ]
                ]
            }
        },
        {
            type: 'Feature',
            id: 'other',
            properties: { name: 'Other' },
            geometry: {
                type: 'Polygon',
                coordinates: [
                    [
                        [40, 0],
                        [40, 20],
                        [60, 20],
                        [60, 0],
                        [40, 0]
                    ]
                ]
            }
        }
    ]
};

/** Completes the engine load while retaining the real mapcn effects. */
async function loadMap() {
    await vi.waitFor(() => expect(engines.maps.some((map) => !map.removed)).toBe(true));
    const map = engines.maps.find((map) => !map.removed);
    if (!map) throw new Error('Expected live map');
    await actAsync(() => {
        map.fire('load');
        map.fire('style.load');
    });
    return map;
}

it.each([true, false])('starts compact credits closed and allows reopening (late source: %s)', async (late) => {
    const user = userEvent.setup();
    await withMounted(
        <ViewMap blank attributionControl={late ? undefined : { customAttribution: 'Swiss cantons' }} />,
        async (output) => {
            await loadMap();
            const credits = output.querySelector('details');
            const toggle = credits?.querySelector('summary');
            if (!credits || !toggle) throw new Error('Expected map attribution');
            if (late) {
                credits.append('Swiss cantons');
                credits.open = true;
            }
            expect(credits.open).toBe(false);
            await actAsync(() => user.click(toggle));
            expect(credits.open).toBe(true);
            expect(credits.textContent).toContain('Swiss cantons');
            await actAsync(() => user.click(toggle));
            expect(credits.open).toBe(false);
        }
    );
});

/** Finds the actual interactive layer installed by mapcn. */
function selectionLayer(map: Engine) {
    const layer = [...map.layers.values()].find((layer) => map.listeners.has(`click:${layer.id}`));
    if (!layer) throw new Error('Expected interactive map layer');
    return layer;
}

/** Evaluates the installed highlight paint through MapLibre's expression implementation. */
function opacity(map: Engine, id: string) {
    const expression = createExpression(selectionLayer(map).paint['fill-opacity'], 'fill-opacity');
    if (expression.result !== 'success') throw new Error('Invalid country highlight expression');
    const value: unknown = expression.value.evaluate({ zoom: 2 }, { type: 'Polygon', id, properties: {} });
    if (typeof value !== 'number') throw new Error('Expected numeric country opacity');
    return value;
}

function ThemeSelectionMap() {
    const [selected, setSelected] = useState('12');

    return (
        <ViewMap center={[0, 0]} zoom={2}>
            <MapGeoJSON
                data={geography}
                interactive
                onClick={({ feature }) => setSelected(String(feature.id))}
                fillPaint={{ 'fill-opacity': ['case', ['==', ['to-string', ['id']], selected], 1, 0.2] }}
            />
        </ViewMap>
    );
}

it('falls back from document themes to the light system theme without recreating the map or losing selection', async () => {
    // Arrange
    const root = document.documentElement;
    const originalClass = root.className;
    const originalTheme = root.dataset.theme ?? null;
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const matches = vi.spyOn(preference, 'matches', 'get').mockReturnValue(false);
    const matchMedia = vi.spyOn(window, 'matchMedia').mockReturnValue(preference);

    try {
        await withMounted(<ThemeSelectionMap />, async () => {
            await actAsync(() => {
                root.className = 'dark';
                root.dataset.theme = 'light';
            });
            const map = await loadMap();
            const documentStyle = map.styles.at(-1);
            const layer = selectionLayer(map);
            const feature = geography.features.find((feature) => feature.id === 'east');
            if (!feature) throw new Error('Expected East boundary');
            await actAsync(() => map.fire('click', layer.id, { features: [feature], lngLat: { lng: 30, lat: 10 } }));
            expect(opacity(map, 'east')).toBeGreaterThan(opacity(map, '12'));

            // Act: class wins over data-theme; removing it reveals data-theme.
            await actAsync(() => root.removeAttribute('class'));
            const systemStyle = map.styles.at(-1);
            expect(systemStyle).not.toBe(documentStyle);
            await actAsync(() => {
                root.dataset.theme = 'dark';
            });
            expect(map.styles.at(-1)).toBe(documentStyle);
            await actAsync(() => {
                delete root.dataset.theme;
            });

            // Assert
            expect(map.styles.at(-1)).toBe(systemStyle);
            expect(engines.maps).toStrictEqual([map]);
            expect(map.removed).toBe(false);
            expect(opacity(map, 'east')).toBeGreaterThan(opacity(map, '12'));

            // Act: system changes still apply after explicit themes are removed.
            await actAsync(() => {
                matches.mockReturnValue(true);
                preference.dispatchEvent(new Event('change'));
            });
            expect(map.styles.at(-1)).toBe(documentStyle);
            expect(opacity(map, 'east')).toBeGreaterThan(opacity(map, '12'));
        });
    } finally {
        matches.mockRestore();
        matchMedia.mockRestore();
        root.className = originalClass;
        if (originalTheme === null) delete root.dataset.theme;
        else root.dataset.theme = originalTheme;
    }
});

it('shows a pointer over selectable arcs and returns the matching arc', async () => {
    const select = vi.fn();
    const from: [number, number] = [170, 10];
    const to: [number, number] = [-170, 20];
    const arcs = [
        { id: 'out', from, to },
        { id: 'back', from: to, to: from }
    ];
    await withMounted(<ArcMap controls={false} data={arcs} onSelect={select} />, async () => {
        const map = await loadMap();
        const layer = selectionLayer(map);
        map.fire('mouseenter', layer.id);
        expect(map.getCanvas().style.cursor).toBe('pointer');
        map.fire('click', layer.id, { features: [{ id: 'back' }] });
        expect(select).toHaveBeenCalledWith(arcs[1]);
        map.fire('mouseleave', layer.id);
        expect(map.getCanvas().style.cursor).toBe('');
    });
});

it('selects a location by ID when clustered points share a label', async () => {
    const select = vi.fn();
    const locations: MapMarker[] = [
        { id: 'west', label: 'Station', coordinates: [-120, 30] },
        { id: 'east', label: 'Station', coordinates: [120, 30] }
    ];
    await withMounted(<ClusterMap controls={false} data={locations} onSelect={select} />, async () => {
        const map = await loadMap();
        const layer = [...map.layers.values()].find((item) => item.id.startsWith('unclustered-point-'));
        if (!layer) throw new Error('Expected individual points');
        map.fire('click', layer.id, { features: [{ properties: { id: 'east' } }] });
        expect(select).toHaveBeenCalledWith(locations[1]);
    });
});

it('expands the topmost cluster and stops responding when interaction is disabled', async () => {
    const locations: MapMarker[] = [{ id: 'east', label: 'Station', coordinates: [30, 20] }];
    function Locations() {
        const [interactive, setInteractive] = useState(true);
        return (
            <>
                <button type="button" onClick={() => setInteractive(false)}>
                    Disable
                </button>
                <ClusterMap controls={false} data={locations} interactive={interactive} />
            </>
        );
    }
    await withMounted(<Locations />, async (root) => {
        const map = await loadMap();
        const layer = selectionLayer(map);
        const source = map.sources.get(layer.source);
        if (!source) throw new Error('Missing cluster source');
        source.getClusterExpansionZoom = (id) => Promise.resolve(id === 7 ? 11 : 8);
        const first = { properties: { cluster_id: 7 }, geometry: { type: 'Point', coordinates: [30, 20] } };
        const second = { properties: { cluster_id: 8 }, geometry: { type: 'Point', coordinates: [31, 21] } };
        map.fire('mouseenter', layer.id);
        expect(map.getCanvas().style.cursor).toBe('pointer');
        await actAsync(() => map.fire('click', layer.id, { features: [first, second] }));
        expect(map.getCenter()).toStrictEqual({ lng: 30, lat: 20 });
        expect(map.getZoom()).toBe(11);

        await actAsync(() => root.querySelector('button')!.click());
        map.fire('mouseenter', layer.id);
        await actAsync(() => map.fire('click', layer.id, { features: [second] }));
        expect(map.getCanvas().style.cursor).toBe('');
        expect(map.getCenter()).toStrictEqual({ lng: 30, lat: 20 });
        expect(map.getZoom()).toBe(11);
    });
});

it('selects the route drawn by the clicked layer', async () => {
    const select = vi.fn();
    const coordinates: [number, number][] = [
        [10, 20],
        [30, 40]
    ];
    const route = { id: 'east', coordinates };
    await withMounted(<RouteMap controls={false} data={[route]} onSelect={select} />, async () => {
        const map = await loadMap();
        const layer = selectionLayer(map);
        expect(map.sources.get(layer.source)?.data).toMatchObject({ geometry: { type: 'LineString', coordinates } });
        await actAsync(() => map.fire('click', layer.id));
        expect(select).toHaveBeenCalledWith(route);
    });
});

it('recovers a street map resource failure without discarding sibling input', async () => {
    const user = userEvent.setup();
    await withMounted(
        <>
            <input aria-label="Location note" />
            <StreetMap controls={false} center={[30, 10]} aria-label="Street map" />
        </>,
        async (output) => {
            // Arrange
            const note = output.querySelector('input');
            const region = output.querySelector('[aria-label="Street map"]');
            if (!note || !region) throw new Error('Expected street map and sibling input');
            expect(region.querySelector('[role="status"]')?.textContent).toBe('Loading map');
            const map = await loadMap();
            await actAsync(() => user.type(note, 'East'));
            expect(region.querySelector('[role="status"]')).toBeNull();

            // Act
            await actAsync(() => map.fire('error'));

            // Assert
            expect(region.querySelector('[role="alert"]')?.textContent).toContain('Unable to load map');
            expect(map.removed).toBe(true);
            expect(note.value).toBe('East');
            const retry = region.querySelector('button');
            if (!retry) throw new Error('Expected street map recovery');

            // Act
            await actAsync(() => user.click(retry));
            expect(region.querySelector('[role="status"]')?.textContent).toBe('Loading map');
            const recovered = await loadMap();

            // Assert
            expect(recovered).not.toBe(map);
            expect(recovered.removed).toBe(false);
            expect(recovered.getCenter()).toStrictEqual({ lng: 30, lat: 10 });
            expect(region.querySelector('[role="alert"]')).toBeNull();
            expect(region.querySelector('[role="status"]')).toBeNull();
            expect(output.querySelector('input')).toBe(note);
            expect(note.value).toBe('East');
        }
    );
});
