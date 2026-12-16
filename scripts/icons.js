import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { icons } from 'lucide';
import { draw, strokeWidth } from '../src/drawing.ts';

/** Convert Lucide primitives to SVG path data in the original 24-unit viewBox. */
function path(tag, a) {
    switch (tag) {
        case 'path': return a.d;
        case 'line': return `M${a.x1} ${a.y1}L${a.x2} ${a.y2}`;
        case 'polyline': return `M${a.points}`;
        case 'polygon': return `M${a.points}Z`;
        case 'circle':
        case 'ellipse': {
            const rx = Number(a.r ?? a.rx);
            const arc = `a${rx} ${a.r ?? a.ry} 0 1 0`;
            return `M${a.cx - rx} ${a.cy}${arc} ${2 * rx} 0${arc} ${-2 * rx} 0Z`;
        }
        case 'rect': {
            const rx = Math.min(a.rx ?? a.ry ?? 0, a.width / 2);
            const ry = Math.min(a.ry ?? a.rx ?? 0, a.height / 2);
            if (!rx || !ry) return `M${a.x} ${a.y}h${a.width}v${a.height}h-${a.width}Z`;
            const arc = `a${rx} ${ry} 0 0 1`;
            const w = a.width - 2 * rx;
            const h = a.height - 2 * ry;
            return `M${Number(a.x) + rx} ${a.y}h${w}${arc} ${rx} ${ry}v${h}${arc} ${-rx} ${ry}` +
                `h${-w}${arc} ${-rx} ${-ry}v${-h}${arc} ${rx} ${-ry}Z`;
        }
        default: throw new Error(`Unsupported Lucide shape: ${tag}`);
    }
}

const code = ["import { icon } from './icon.js';"];
const types = ["import type { LucideIcon } from 'lucide-react';", "export type { LucideIcon, LucideProps } from 'lucide-react';"];

for (const [name, [, , shapes]] of Object.entries(icons)) {
    const nodes = shapes.map(([tag, attrs], key) => {
        const { outline } = draw(path(tag, attrs), 'icon');
        if (!outline || /NaN|Infinity/.test(outline)) throw new Error(`Invalid path in ${name}`);
        return ['path', { key: String(key), d: outline, fill: attrs.fill }];
    });
    code.push(`export const ${name} = /* @__PURE__ */ icon('${name}', ${JSON.stringify(nodes)}, ${strokeWidth.outline});`);
    types.push(`export declare const ${name}: LucideIcon;`);
}

await mkdir('dist', { recursive: true });
await writeFile('dist/icons.js', code.join('\n'));
await writeFile('dist/icons.d.ts', types.join('\n'));
await copyFile('node_modules/lucide/LICENSE', 'dist/LICENSE.lucide');
