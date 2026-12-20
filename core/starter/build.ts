import { execFile } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

/** Use the same routes for React Router and GitHub Pages. */
export function pages() {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes).map(([url, file]) => ({ url, source: relative(process.cwd(), file) }));
}

if (import.meta.main) {
    const { values } = parseArgs({
        args: Bun.argv.slice(3),
        options: { base: { type: 'string', default: '/' }, port: { type: 'string' }, open: { type: 'boolean' } }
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
    } else {
        const dev = Bun.argv[2] === 'dev';
        const routes: Record<string, Response> = {};
        if (dev && existsSync('public')) {
            for (const file of new Bun.Glob('**/*').scanSync('public')) {
                routes[base + file] = new Response(Bun.file(`public/${file}`));
            }
        }
        const server = Bun.serve({
            hostname: 'localhost',
            port: Number(values.port ?? 0),
            development: dev,
            routes: dev
                ? { ...routes, '/*': (await import(resolve('index.html'))).default }
                : { [base + '*']: { dir: './dist' } }
        });
        const url = new URL(base, server.url).href;
        console.log(url);
        if (values.open) {
            const [command, ...args] =
                process.platform === 'darwin'
                    ? ['open', url]
                    : process.platform === 'win32'
                      ? ['rundll32', 'url.dll,FileProtocolHandler', url]
                      : ['xdg-open', url];
            execFile(command!, args, (error) => {
                if (error) console.warn(`Could not open the browser. Open ${url} manually.`);
            });
        }
    }
}
