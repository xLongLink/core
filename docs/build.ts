import { cpSync, existsSync, rmSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';

/** Read the latest commit date per source without using checkout timestamps. */
export function guideDates() {
    if (!Bun.which('git')) return {};
    const git = (...args: string[]) =>
        Bun.spawnSync(['git', ...args])
            .stdout.toString()
            .trim();
    if (git('rev-parse', '--is-shallow-repository') !== 'false') return {};

    const history = git('log', '--relative', '--format=@%cs', '--name-only', '--no-renames', '--', 'src');
    const dates: Record<string, string> = {};
    let date;
    for (const line of history.split('\n')) {
        if (line.startsWith('@')) date = line.slice(1);
        else if (line && date) dates[line] ??= date;
    }
    return dates;
}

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
        const { plugins } = await import('./plugin');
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
        const html = (await Bun.file('dist/index.html').text()).replace('<base href="/">', `<base href="${base}">`);
        await Bun.write('dist/index.html', html);
        for (const { url } of pages()) {
            const path = url.slice(1);
            if (!path) continue;
            await Bun.write(`dist/${path}.html`, html);
            await Bun.write(`dist/${path}/index.html`, html);
        }
    } else {
        const dev = Bun.argv[2] === 'dev';
        const routes: Record<string, Response | { POST(request: Request): Promise<Response> }> = {};
        if (dev && existsSync('public')) {
            for (const file of new Bun.Glob('**/*').scanSync('public')) {
                routes[base + file] = new Response(Bun.file(`public/${file}`));
            }
        }
        if (dev && (await import('./plugin')).editor) {
            const files = new Set(pages().map(({ source }) => source));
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
                    Bun.openInEditor(`${process.cwd()}/${file}`);
                    return new Response(null, { status: 204 });
                }
            };
        }
        const server = Bun.serve({
            hostname: 'localhost',
            port: Number(values.port ?? 0),
            development: dev,
            routes: dev
                ? { ...routes, '/*': (await import('./index.html')).default }
                : { [base + '*']: { dir: './dist' } }
        });
        console.log(new URL(base, server.url).href);
    }
}
