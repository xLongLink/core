import type { BunPlugin } from 'bun';
import { VFile } from 'vfile';
import { compile } from '@mdx-js/mdx';
import gfm from 'remark-gfm';
import { matter } from 'vfile-matter';
import path from 'node:path';
import { remarkTabs } from '@xlonglink/core/remark';
import shiki from '@shikijs/rehype';
import slug from 'rehype-slug';

const highlight = {
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    addLanguageClass: true
};

const plugin: BunPlugin = {
    name: 'mdx',
    setup(build) {
        build.onResolve({ filter: /^react(?:-dom)?(?:\/.*)?$/u }, async ({ path: specifier }) => ({
            path: await Bun.resolve(specifier, process.cwd())
        }));
        build.onLoad({ filter: /\.mdx?$/u }, async ({ path: source }) => {
            const file = new VFile({ path: source, value: await Bun.file(source).text() });
            matter(file, { strip: true });
            const frontmatter = `export const frontmatter = ${JSON.stringify(file.data.matter)};\n`;
            const code = await compile(file, {
                remarkPlugins: [gfm, remarkTabs],
                rehypePlugins: [slug, [shiki, highlight]]
            });
            return { contents: frontmatter + String(code), loader: 'js', resolveDir: path.dirname(source) };
        });
    }
};

export default plugin;
