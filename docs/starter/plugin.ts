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

export function mdx(transform?: (source: string, path: string) => string): BunPlugin {
    return {
        name: 'mdx',
        setup(build) {
            build.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, ({ path }) => ({
                path: Bun.resolveSync(path, import.meta.dir)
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
                const source = String(file);
                const frontmatter = `export const frontmatter = ${JSON.stringify(file.data.matter)};\n\n`;
                if (namespace === 'navigation') {
                    const sketch =
                        source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
                    return { contents: frontmatter + sketch, loader: 'jsx' as const, resolveDir: dirname(path) };
                }
                file.value = frontmatter + (transform ? transform(source, path) : source);
                const code = await compile(file, {
                    providerImportSource: '@mdx-js/react',
                    remarkPlugins: [gfm],
                    rehypePlugins: [slug, [shiki, highlight]]
                });
                return { contents: String(code), loader: 'js' as const, resolveDir: dirname(path) };
            }
        }
    };
}

const plugin = mdx();
export default plugin;
export const plugins = [plugin];
export const editor = false;
