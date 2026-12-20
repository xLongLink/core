import { cpSync, existsSync, rmSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';

/** Use the same routes for React Router and GitHub Pages. */
export function pages() {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes).map(([url, file]) => ({ url, source: relative(process.cwd(), file) }));
}

if (import.meta.main) {
    const { values } = parseArgs({
        args: Bun.argv.slice(3),
        options: { base: { type: 'string', default: '/' }, port: { type: 'string' } }
    });
    const base = values.base.replace(/\/?$/, '/');
    if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('Expected a base path such as /core/');

    if (Bun.argv[2] === 'build') {
        const config = Bun.TOML.parse(await Bun.file('bunfig.toml').text());
        const plugins = [];
        for (const name of config.serve.static.plugins) {
            const plugin = await import(Bun.resolveSync(name, process.cwd()));
            plugins.push(plugin.default);
        }
        rmSync('dist', { force: true, recursive: true });
        if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
        await Bun.build({
            entrypoints: ['./index.html'],
            outdir: 'dist',
            publicPath: base,
            splitting: true,
            minify: true,
            plugins
        });
        const html = (await Bun.file('dist/index.html').text()).replace('<base href="/"', `<base href="${base}"`);
        await Bun.write('dist/index.html', html);
        for (const { url } of pages()) {
            if (url !== '/') await Bun.write(`dist${url}/index.html`, html);
        }
    } else if (Bun.argv[2] === 'preview') {
        const server = Bun.serve({
            hostname: 'localhost',
            port: Number(values.port ?? 0),
            development: false,
            routes: { [base + '*']: { dir: './dist' } }
        });
        console.log(new URL(base, server.url).href);
    } else {
        throw new Error('Expected build or preview.');
    }
}
