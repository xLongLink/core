import { rmSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';
import config from './bunfig.toml';
import type { BunPlugin } from 'bun';

/** Use the same routes for React Router and GitHub Pages. */
export function pages() {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes).map(([url, file]) => ({ url, source: relative(process.cwd(), file) }));
}

async function loadPlugins() {
    const plugins: BunPlugin[] = [];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- Bun imports local TOML as any.
    const { serve } = config as { serve: { static: { plugins: string[] } } };
    for (const name of serve.static.plugins) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- Bun validates configured plugins at build time.
        const plugin = (await import(name)) as { default: BunPlugin };
        plugins.push(plugin.default);
    }
    return plugins;
}

async function build(base: string) {
    rmSync('dist', { force: true, recursive: true });
    await Bun.build({
        entrypoints: ['./index.html'],
        outdir: 'dist',
        publicPath: base,
        splitting: true,
        minify: true,
        plugins: await loadPlugins()
    });
    const template = await Bun.file('dist/index.html').text();
    const html = template.replace('<base href="/"', `<base href="${base}"`);
    await Bun.write('dist/index.html', html);
    for (const { url } of pages()) {
        if (url !== '/') await Bun.write(`dist${url}/index.html`, html);
    }
}

if (import.meta.main) {
    const { values } = parseArgs({ options: { base: { type: 'string', default: '/' } } });
    const base = values.base.replace(/\/?$/, '/');
    if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('Expected a base path such as /core/');

    await build(base);
}
