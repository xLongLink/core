import { compile } from '@mdx-js/mdx';
import { dirname, resolve } from 'node:path';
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
        build.onResolve({ filter: /\.mdx?\?nav$/ }, ({ path, importer }) => ({
            path: resolve(dirname(importer), path.slice(0, -4)),
            namespace: 'navigation'
        }));
        build.onLoad({ filter: /\.mdx?$/, namespace: 'navigation' }, load);
        build.onLoad({ filter: /\.mdx?$/ }, load);

        async function load({ path, namespace }: { path: string; namespace: string }) {
            const file = new VFile({ path, value: await Bun.file(path).text() });
            matter(file, { strip: true });
            const frontmatter = `export const frontmatter = ${JSON.stringify(file.data.matter)};\n\n`;
            if (namespace === 'navigation') {
                return { contents: frontmatter, loader: 'js' as const };
            }
            file.value = frontmatter + String(file);
            const code = await compile(file, {
                providerImportSource: '@mdx-js/react',
                remarkPlugins: [gfm],
                rehypePlugins: [slug, [shiki, highlight]]
            });
            return { contents: String(code), loader: 'js' as const, resolveDir: dirname(path) };
        }
    }
};

export default plugin;
