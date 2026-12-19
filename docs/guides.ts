import { compile } from '@mdx-js/mdx';
import { dirname } from 'node:path';
import shiki from '@shikijs/rehype';
import slug from 'rehype-slug';
import gfm from 'remark-gfm';
import type { BunPlugin } from 'bun';

export function sources() {
    return Array.from(new Bun.Glob('**/*.{md,mdx,jsx}').scanSync('src'))
        .sort()
        .map((source) => ({ source, url: `/${source.replace(/\.(mdx?|jsx)$/, '').replace(/(^|\/)index$/, '')}` }));
}

type Options = {
    split?: boolean;
    dates?: Record<string, string>;
    transform?: (source: string, path: string) => string;
};

export function guides({ split, dates = {}, transform }: Options = {}): BunPlugin {
    return {
        name: 'guides',
        setup(build) {
            build.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, ({ path }) => ({
                path: Bun.resolveSync(path, import.meta.dir)
            }));
            build.onResolve({ filter: /^guide-list$/ }, () => ({ path: 'guides', namespace: 'list' }));
            build.onLoad({ filter: /.*/, namespace: 'list' }, () => {
                const imports = [];
                const entries = [];
                for (const [index, guide] of sources().entries()) {
                    const path = `${import.meta.dir}/src/${guide.source}`;
                    const lazy = split && !guide.source.endsWith('.jsx');
                    imports.push(`import * as p${index} from ${JSON.stringify(lazy ? `navigation:${path}` : path)};`);
                    const load = lazy ? `, load: () => import(${JSON.stringify(path)})` : '';
                    entries.push(`{...${JSON.stringify(guide)}, page:p${index}${load}}`);
                }
                return {
                    contents: `${imports.join('\n')}\nexport const dates=${JSON.stringify(dates)};\nexport default [${entries.join(',')}];`,
                    loader: 'js'
                };
            });
            build.onResolve({ filter: /^navigation:/ }, ({ path }) => ({
                path: path.slice('navigation:'.length),
                namespace: 'navigation'
            }));
            async function load(path: string, navigation: boolean) {
                let source = await Bun.file(path).text();
                const header = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/);
                if (header) source = source.slice(header[0].length);
                if (navigation) {
                    source = source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
                } else if (transform) source = transform(source, path);
                if (header) {
                    const metadata = Bun.YAML.parse(header[1]);
                    source = `export const frontmatter = ${JSON.stringify(metadata)};\n\n${source}`;
                }
                const code = await compile(
                    { path, value: source },
                    {
                        providerImportSource: '@mdx-js/react',
                        remarkPlugins: [gfm],
                        rehypePlugins: navigation
                            ? []
                            : [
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
                    }
                );
                return { contents: String(code), loader: 'js' as const, resolveDir: dirname(path) };
            }
            build.onLoad({ filter: /\.mdx?$/, namespace: 'navigation' }, ({ path }) => load(path, true));
            build.onLoad({ filter: /\.mdx?$/ }, ({ path }) => load(path, false));
        }
    };
}
