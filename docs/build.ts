import { rmSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';
import mdx, { readGuide } from './plugin';

/** Use the same routes for React Router and GitHub Pages. */
function pages() {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes)
        .filter(([url]) => url !== '/')
        .map(([url, file]) => ({ url, source: relative(process.cwd(), file) }));
}

/** Read sidebar metadata without bundling guide content into the entry point. */
export async function routes() {
    return Promise.all(
        pages().map(async (page) => {
            if (page.source.endsWith('.jsx')) return page;
            const file = await readGuide(page.source);
            return { ...page, frontmatter: file.data.matter };
        })
    );
}

async function build(base: string) {
    const { default: tailwind } = await import('bun-plugin-tailwind');
    rmSync('dist', { force: true, recursive: true });
    await Bun.build({
        entrypoints: ['./index.html'],
        outdir: 'dist',
        publicPath: base,
        splitting: true,
        minify: true,
        plugins: [mdx, tailwind]
    });
    const template = await Bun.file('dist/index.html').text();
    const html = template.replace('<base href="/"', `<base href="${base}"`);
    await Bun.write('dist/index.html', html);
    await Promise.all(pages().map(async ({ url }) => Bun.write(`dist${url}/index.html`, html)));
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
