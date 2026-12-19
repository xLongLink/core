import mdx from '@mdx-js/rollup';
import shiki from '@shikijs/rehype';
import slug from 'rehype-slug';
import frontmatter from 'remark-frontmatter';
import gfm from 'remark-gfm';
import metadata from 'remark-mdx-frontmatter';
import type { Plugin } from 'vite';
import { guidePath } from './path.ts';

/** Compile guides and serve each route from a static copy of the application shell. */
export function docs(extraRoutes: readonly { url: string }[] = []): Plugin[] {
    let sourceRoot: string;
    return [
        {
            name: 'longlink:guide-navigation',
            transform(source, id) {
                if (!/\.mdx?\?navigation$/.test(id)) return;
                const header = source.match(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/)?.[0] ?? '';
                const sketch = source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
                return `${header}\n\n${sketch}\n`;
            }
        },
        mdx({
            providerImportSource: '@mdx-js/react',
            remarkPlugins: [frontmatter, metadata, gfm],
            rehypePlugins: [
                slug,
                [
                    shiki,
                    {
                        themes: { light: 'github-light', dark: 'github-dark' },
                        defaultColor: false,
                        addLanguageClass: true
                    }
                ]
            ]
        }),
        {
            name: 'longlink:static-guides',
            apply: 'build',
            enforce: 'post',
            configResolved(config) {
                sourceRoot = `${config.root}/src/`;
            },
            generateBundle(_, bundle) {
                const index = bundle['index.html'];
                if (index?.type !== 'asset') return;
                const paths = extraRoutes.map(({ url }) => url.slice(1));
                for (const id of this.getModuleIds()) {
                    if (!id.startsWith(sourceRoot) || !/\.(mdx?|jsx)$/.test(id)) continue;
                    const path = guidePath(id.slice(sourceRoot.length));
                    if (path) paths.push(path);
                }
                for (const path of paths) {
                    for (const fileName of [`${path}.html`, `${path}/index.html`]) {
                        this.emitFile({ type: 'asset', fileName, source: index.source });
                    }
                }
            }
        }
    ];
}
