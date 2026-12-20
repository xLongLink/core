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

async function main() {
    const { values } = parseArgs({
        args: Bun.argv.slice(3),
        options: { base: { type: 'string', default: '/' }, port: { type: 'string' } }
    });
    const base = values.base.replace(/\/?$/, '/');
    if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('Expected a base path such as /core/');

    if (Bun.argv[2] === 'build') {
        await build(base);
    } else if (Bun.argv[2] === 'preview') {
        const server = Bun.serve({
            hostname: 'localhost',
            port: Number(values.port ?? 0),
            development: false,
            routes: { [`${base}*`]: { dir: './dist' } }
        });
        console.log(new URL(base, server.url).href);
    } else {
        throw new Error('Expected build or preview.');
    }
}

if (import.meta.main) await main();
