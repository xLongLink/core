import rough from 'roughjs';
import type { RoughGenerator } from 'roughjs/bin/generator.js';

// Rough.js declares an ESM default but ships module.exports to Node.
const pen = (rough as unknown as { generator(): RoughGenerator }).generator();

export const strokeWidth = { outline: 1.65, accent: 3, hatch: 0.9 } as const;
export const hatchOpacity = 0.6;

export function pencilPaths() {
    return Array.from({ length: 17 }, (_, i) => {
        const line = pen.line(0, 0, 400, 0, {
            roughness: 2.1,
            bowing: 1.45,
            seed: 291 + 47 * i,
            preserveVertices: true
        });
        return pen.opsToPath(line.sets[0]);
    });
}

/** Convert SVG path data into repeatable paths for SVG or Canvas Path2D. */
export function draw(d: string, mode: 'stroke' | 'hatch' | 'icon' = 'stroke') {
    const { sets } = pen.path(d, {
        seed: 42,
        roughness: 0.65,
        preserveVertices: mode === 'icon',
        disableMultiStroke: mode === 'icon',
        hachureGap: 4,
        fill: mode === 'hatch' ? 'currentColor' : undefined
    });
    let outline = '';
    let shading = '';
    for (const set of sets) {
        if (set.type === 'fillSketch') shading = pen.opsToPath(set, 2);
        else outline = pen.opsToPath(set, 2);
    }
    return { outline, shading };
}
