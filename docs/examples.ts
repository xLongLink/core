import { readFile } from 'node:fs/promises';
import { transformWithOxc, type Plugin } from 'vite';

/** Compile the displayed example as a lazy module, using the Solution View component scope. */
export function examples(): Plugin {
    const prefix = '\0docs-example:';
    return {
        name: 'longlink:examples',
        enforce: 'pre',
        async resolveId(source, importer) {
            if (!source.endsWith('.mdx?example')) return;
            const file = await this.resolve(source.slice(0, -8), importer, { skipSelf: true });
            if (!file) throw new Error(`Missing example page: ${source}`);
            return `${prefix}${file.id}.jsx`;
        },
        async load(id) {
            if (!id.startsWith(prefix)) return;
            const file = id.slice(prefix.length, -4);
            this.addWatchFile(file);
            const markdown = (await readFile(file, 'utf8')).replaceAll('\r\n', '\n');
            const source = markdown.match(/^## Example\n+```jsx\n([\s\S]+?)\n```$/m)?.[1];
            if (!source) throw new Error(`Missing component example: ${file}`);
            const components = new Set(Array.from(source.matchAll(/<([A-Z]\w*)\b/g), (match) => match[1]));
            for (const name of ['useTable', 'dataGridFeatures']) {
                if (new RegExp(`\\b${name}\\b`).test(source)) components.add(name);
            }
            const hooks = ['useState', 'useMemo', 'useEffect', 'useRef', 'useCallback'].filter((name) =>
                new RegExp(`\\b${name}\\b`).test(source)
            );
            const imports = [
                `import { ${Array.from(components).join(', ')} } from '@xlonglink/core';`,
                hooks.length ? `import { ${hooks.join(', ')} } from 'react';` : ''
            ].join('\n');
            const name = source.match(/^function (\w+)\(/m)?.[1];
            const exported = /\bexport default\b/.test(source) ? '' : `\nexport default ${name};`;
            const result = await transformWithOxc(`${imports}\n${source}${exported}`, `${file}.jsx`, {
                jsx: { runtime: 'automatic' },
                sourcemap: true
            });
            return { code: result.code, map: result.map };
        }
    };
}
