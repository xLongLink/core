import { compile } from '@mdx-js/mdx';
import { rm } from 'node:fs/promises';
import { dirname, relative } from 'node:path';
import { parseArgs } from 'node:util';
import shiki from '@shikijs/rehype';
import slug from 'rehype-slug';
import gfm from 'remark-gfm';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';
import type { BunPlugin } from 'bun';

const highlight = {
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    addLanguageClass: true
};

const mdx: BunPlugin = {
    name: 'mdx',
    setup(build) {
        build.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, ({ path }) => ({
            path: Bun.resolveSync(path, process.cwd())
        }));
        build.onLoad({ filter: /\.mdx?$/ }, async ({ path }) => {
            const file = await readGuide(path);
            const code = await compile(file, { remarkPlugins: [gfm], rehypePlugins: [slug, [shiki, highlight]] });
            return { contents: String(code), loader: 'js', resolveDir: dirname(path) };
        });
    }
};

async function readGuide(path: string) {
    const file = new VFile({ path, value: await Bun.file(path).text() });
    matter(file, { strip: true });
    return file;
}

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

export default mdx;

async function buildSite(dir: string, base: string) {
    const { default: tailwind } = await import('bun-plugin-tailwind');
    await rm(dir, { force: true, recursive: true });
    await Bun.build({
        entrypoints: ['./index.html'],
        outdir: dir,
        publicPath: base,
        splitting: true,
        minify: true,
        plugins: [mdx, tailwind]
    });
    const index = Bun.file(`${dir}/index.html`);
    const template = await index.text();
    const html = template.replace('<base href="/"', `<base href="${base}"`);
    await Bun.write(index, html);
    await Promise.all(pages().map(async ({ url }) => Bun.write(`${dir}${url}/index.html`, html)));
}

if (import.meta.main) {
    const { values } = parseArgs({
        options: { base: { type: 'string', default: '/' }, preview: { type: 'boolean' }, port: { type: 'string' } }
    });
    const base = values.base.replace(/\/?$/, '/');
    if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('Expected a base path such as /core/');

    const dir = Bun.fileURLToPath(new URL('dist', import.meta.url));
    if (values.preview) {
        const server = Bun.serve({
            hostname: 'localhost',
            port: Number(values.port ?? 0),
            development: false,
            routes: { [`${base}*`]: { dir } }
        });
        console.log(new URL(base, server.url).href);
    } else {
        await buildSite(dir, base);
    }
}
