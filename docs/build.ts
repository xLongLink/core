import { compile } from '@mdx-js/mdx';
import { rm } from 'node:fs/promises';
import path from 'node:path';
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

async function readGuide(source: string): Promise<VFile> {
    const file = new VFile({ path: source, value: await Bun.file(source).text() });
    matter(file, { strip: true });
    return file;
}

const mdx: BunPlugin = {
    name: 'mdx',
    setup(build) {
        // Linked Core and the docs must share one React instance.
        build.onResolve({ filter: /^react(?:-dom)?(?:\/.*)?$/u }, async ({ path: specifier }) => ({
            path: await Bun.resolve(specifier, process.cwd())
        }));
        build.onLoad({ filter: /\.mdx?$/u }, async ({ path: source }) => {
            const file = await readGuide(source);
            const code = await compile(file, { remarkPlugins: [gfm], rehypePlugins: [slug, [shiki, highlight]] });
            return { contents: String(code), loader: 'js', resolveDir: path.dirname(source) };
        });
    }
};

interface Page {
    url: string;
    source: string;
    frontmatter?: VFile['data']['matter'];
}

/** Use the same routes for React Router and GitHub Pages. */
function pages(): Page[] {
    const router = new Bun.FileSystemRouter({ style: 'nextjs', dir: './src', fileExtensions: ['.md', '.mdx', '.jsx'] });
    return Object.entries(router.routes)
        .filter(([url]) => url !== '/')
        .map(([url, file]) => ({ url, source: path.relative(process.cwd(), file) }));
}

/** Read sidebar metadata without bundling guide content into the entry point. */
async function routes(): Promise<Page[]> {
    return Promise.all(
        pages().map(async ({ url, source }) => {
            if (source.endsWith('.jsx')) {
                return { url, source };
            }
            const file = await readGuide(source);
            return { url, source, frontmatter: file.data.matter };
        })
    );
}

if (import.meta.main) {
    const base = '/core/';
    const dir = Bun.fileURLToPath(new URL('dist', import.meta.url));
    await rm(dir, { force: true, recursive: true });
    await Bun.build({
        entrypoints: ['./index.html'],
        outdir: dir,
        publicPath: base,
        splitting: true,
        minify: true,
        plugins: [mdx]
    });
    const index = Bun.file(`${dir}/index.html`);
    const template = await index.text();
    const html = template.replace('<base href="/"', `<base href="${base}"`);
    await Bun.write(index, html);
    await Promise.all(pages().map(async ({ url }) => Bun.write(`${dir}${url}/index.html`, html)));
}

export { routes };
export default mdx;
