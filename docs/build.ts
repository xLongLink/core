import { rm } from 'node:fs/promises';
import path from 'node:path';

import { compile } from '@mdx-js/mdx';
import shiki from '@shikijs/rehype';
import { remarkTabs } from '@xlonglink/core/remark';
import type { BunPlugin } from 'bun';
import slug from 'rehype-slug';
import gfm from 'remark-gfm';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

const highlight = {
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    addLanguageClass: true
};

async function loadGuide({ path: source, namespace }: Bun.OnLoadArgs): Promise<Bun.OnLoadResult> {
    const file = new VFile({ path: source, value: await Bun.file(source).text() });
    matter(file, { strip: true });
    if (namespace === 'frontmatter') {
        return { contents: JSON.stringify(file.data.matter), loader: 'json' };
    }
    const code = await compile(file, { remarkPlugins: [gfm, remarkTabs], rehypePlugins: [slug, [shiki, highlight]] });
    return { contents: String(code), loader: 'js', resolveDir: path.dirname(source) };
}

const mdx: BunPlugin = {
    name: 'mdx',
    setup(build) {
        // Linked Core and the docs must share one React instance.
        build.onResolve({ filter: /^react(?:-dom)?(?:\/.*)?$/u }, async ({ path: specifier }) => ({
            path: await Bun.resolve(specifier, process.cwd())
        }));
        build.onResolve({ filter: /\.mdx?\?frontmatter$/u }, ({ path: source, importer }) => ({
            path: path.resolve(path.dirname(importer), source.replace('?frontmatter', '')),
            namespace: 'frontmatter'
        }));
        build.onLoad({ filter: /\.mdx?$/u, namespace: 'frontmatter' }, loadGuide);
        build.onLoad({ filter: /\.mdx?$/u }, loadGuide);
    }
};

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
    const template = await Bun.file(`${dir}/index.html`).text();
    const html = template.replace('<base href="/"', `<base href="${base}"`);
    const pages = Object.keys(import.meta.glob('./src/**/*.{md,mdx,jsx}'));
    await Promise.all(
        pages.map(async (file) => {
            const url = file.replace('./src', '').replace(/(?:\/index)?\.(?:mdx?|jsx)$/u, '');
            await Bun.write(`${dir}${url}/index.html`, html);
        })
    );
}

export default mdx;
