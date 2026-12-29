import { rm } from 'node:fs/promises';
import path from 'node:path';

import { compile } from '@mdx-js/mdx';
import { markdown } from '@xlonglink/core/markdown';
import type { BunPlugin } from 'bun';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

import { fallbackLanguage, fileLanguage, languages, localizedPath } from './languages';
import { orphanTranslations, pagePath } from './page-path';

async function loadGuide({ path: source, namespace }: Bun.OnLoadArgs): Promise<Bun.OnLoadResult> {
    const file = new VFile({ path: source, value: await Bun.file(source).text() });
    matter(file, { strip: true });
    if (namespace === 'frontmatter') {
        return { contents: JSON.stringify(file.data.matter), loader: 'json' };
    }
    const code = await compile(file, markdown);
    return { contents: String(code), loader: 'js', resolveDir: path.dirname(source) };
}

const mdx: BunPlugin = {
    name: 'mdx',
    setup(build) {
        // Linked Core and the docs must share React and router contexts.
        build.onResolve({ filter: /^react(?:-dom|-router)?(?:\/.*)?$/u }, async ({ path: specifier }) => ({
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
    const files = Object.keys(import.meta.glob('./src/**/*.{md,mdx,jsx}'));
    const orphans = orphanTranslations(files);
    if (orphans.length > 0) throw new Error(`Translations without a source page: ${orphans.join(', ')}`);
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
    // Every page gets a static entry per language, so a direct link also opens a page that is not
    // translated yet. Its `lang` names the language the reader will see.
    const translated = new Set(files.map((file) => `${fileLanguage(file)}:${pagePath(file)}`));
    const sources = files.filter((file) => fileLanguage(file) === fallbackLanguage);
    await Promise.all(
        languages.flatMap(({ code }) =>
            sources.map((file) => {
                const url = pagePath(file);
                const lang = translated.has(`${code}:${url}`) ? code : fallbackLanguage;
                return Bun.write(
                    `${dir}${localizedPath(url, code)}/index.html`,
                    html.replace(/<html lang="[^"]*"/u, `<html lang="${lang}"`)
                );
            })
        )
    );
}

export default mdx;
