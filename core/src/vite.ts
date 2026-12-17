import { fumadocsMdx } from 'fumadocs-mdx/vite';
import type { Plugin } from 'vite';
import { guidePath } from './docs/path.js';

/** Compile guides and serve each route from a static copy of the application shell. */
export function docs(): Plugin[] {
    let sourceRoot: string;
    return [
        ...fumadocsMdx({
            globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
        }),
        {
            name: 'longlink:static-guides',
            apply: 'build',
            enforce: 'post',
            configResolved(config) {
                sourceRoot = `${config.root}/src/`;
            },
            generateBundle(_, bundle) {
                const index = bundle['index.html'];
                if (index?.type !== 'asset') return;
                for (const id of this.getModuleIds()) {
                    if (!id.startsWith(sourceRoot) || !/\.mdx?$/.test(id)) continue;
                    const path = guidePath(id.slice(sourceRoot.length));
                    if (!path) continue;
                    for (const fileName of [`${path}.html`, `${path}/index.html`]) {
                        this.emitFile({ type: 'asset', fileName, source: index.source });
                    }
                }
            }
        }
    ];
}
