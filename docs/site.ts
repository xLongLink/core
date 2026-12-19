import { cpSync, existsSync, rmSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { sources } from './guides';

const { values } = parseArgs({
    args: Bun.argv.slice(3),
    options: { base: { type: 'string', default: '/' }, port: { type: 'string' } }
});
const base = values.base.replace(/\/?$/, '/');
if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('Expected a base path such as /core/');

if (Bun.argv[2] === 'build') {
    const { plugins, routes } = await import('./plugin');
    rmSync('dist', { force: true, recursive: true });
    if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
    await Bun.build({
        entrypoints: ['./index.html'],
        outdir: 'dist',
        publicPath: base,
        splitting: true,
        minify: true,
        define: { 'process.env.NODE_ENV': '"production"' },
        plugins
    });
    const html = (await Bun.file('dist/index.html').text()).replace('<base href="/">', `<base href="${base}">`);
    const paths = [
        ...sources()
            .map(({ url }) => url.slice(1))
            .filter(Boolean),
        ...routes
    ];
    await Bun.write('dist/index.html', html);
    for (const path of paths) {
        await Bun.write(`dist/${path}.html`, html);
        await Bun.write(`dist/${path}/index.html`, html);
    }
} else {
    const dev = Bun.argv[2] === 'dev';
    const root = dev ? 'public' : 'dist';
    const routes: Record<string, (() => Response) | { POST(request: Request): Promise<Response> }> = {};
    if (existsSync(root)) {
        for (const file of new Bun.Glob('**/*').scanSync(root)) {
            routes[base + file] = () => new Response(Bun.file(`${root}/${file}`));
        }
    }
    if (dev && existsSync('views.jsx')) {
        const files = new Set([...sources().map(({ source }) => `src/${source}`), 'views.jsx']);
        routes['/__open-in-editor'] = {
            async POST(request: Request) {
                const file = await request.text();
                const origin = new URL(request.url);
                if (
                    origin.hostname !== 'localhost' ||
                    request.headers.get('origin') !== origin.origin ||
                    !files.has(file)
                ) {
                    return new Response(null, { status: 403 });
                }
                Bun.openInEditor(`${import.meta.dir}/${file}`);
                return new Response(null, { status: 204 });
            }
        };
    }
    const server = Bun.serve({
        hostname: 'localhost',
        port: Number(values.port ?? (dev ? 5173 : 4173)),
        development: dev,
        routes: {
            ...routes,
            '/*': dev ? (await import('./index.html')).default : () => new Response(Bun.file('dist/index.html'))
        }
    });
    console.log(new URL(base, server.url).href);
}
