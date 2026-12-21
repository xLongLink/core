import path from 'node:path';

import { compile } from '@mdx-js/mdx';
import { rehypeHighlight, remarkTabs } from '@xlonglink/core/markdown';
import type { BunPlugin } from 'bun';
import slug from 'rehype-slug';
import gfm from 'remark-gfm';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

const plugin: BunPlugin = {
    name: 'mdx',
    setup(build) {
        build.onResolve({ filter: /^react(?:-dom|-router)?(?:\/.*)?$/u }, async ({ path: specifier }) => ({
            path: await Bun.resolve(specifier, process.cwd())
        }));
        build.onLoad({ filter: /\.mdx?$/u }, async ({ path: source }) => {
            const file = new VFile({ path: source, value: await Bun.file(source).text() });
            matter(file, { strip: true });
            const frontmatter = `export const frontmatter = ${JSON.stringify(file.data.matter)};\n`;
            const code = await compile(file, {
                remarkPlugins: [gfm, remarkTabs],
                rehypePlugins: [slug, rehypeHighlight]
            });
            return { contents: frontmatter + String(code), loader: 'js', resolveDir: path.dirname(source) };
        });
    }
};

export default plugin;
