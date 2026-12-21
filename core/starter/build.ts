import { rm } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import type { BunPlugin } from 'bun';

import config from './bunfig.toml';

/** Use the same routes for React Router and GitHub Pages. */
function pages(): { url: string; source: string }[] {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes).map(([url, file]) => ({ url, source: path.relative(process.cwd(), file) }));
}

async function loadPlugins(): Promise<BunPlugin[]> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- Bun imports local TOML as any.
    const { serve } = config as { serve: { static: { plugins: string[] } } };
    return Promise.all(
        serve.static.plugins.map(async (name) => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion -- Bun validates configured plugins at build time.
            const plugin = (await import(name)) as { default: BunPlugin };
            return plugin.default;
        })
    );
}

async function build(base: string): Promise<void> {
    await rm('dist', { force: true, recursive: true });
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
    const paths = pages()
        .filter(({ url }) => url !== '/')
        .map(({ url }) => `dist${url}/index.html`);
    await Promise.all(['dist/index.html', ...paths].map(async (file) => Bun.write(file, html)));
}

if (import.meta.main) {
    const { values } = parseArgs({ options: { base: { type: 'string', default: '/' } } });
    const base = values.base.replace(/\/?$/u, '/');
    if (!/^\/(?:[\w-]+\/)*$/u.test(base)) {
        throw new Error('Expected a base path such as /core/');
    }

    await build(base);
}

export default pages;
