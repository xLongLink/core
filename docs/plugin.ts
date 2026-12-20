import { compile } from '@mdx-js/mdx';
import { dirname } from 'node:path';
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

const plugin: BunPlugin = {
    name: 'mdx',
    setup(build) {
        build.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, ({ path }) => ({
            path: Bun.resolveSync(path, process.cwd())
        }));
        build.onLoad({ filter: /\.mdx?$/ }, async ({ path }) => {
            const file = await readGuide(path);
            const frontmatter = `export const frontmatter = ${JSON.stringify(file.data.matter)};\n\n`;
            const code = await compile(file, {
                providerImportSource: '@mdx-js/react',
                remarkPlugins: [gfm],
                rehypePlugins: [slug, [shiki, highlight]]
            });
            return { contents: frontmatter + String(code), loader: 'js', resolveDir: dirname(path) };
        });
    }
};

export async function readGuide(path: string) {
    const file = new VFile({ path, value: await Bun.file(path).text() });
    matter(file, { strip: true });
    return file;
}

export default plugin;
