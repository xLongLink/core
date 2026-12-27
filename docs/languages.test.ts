import { expect, it } from 'bun:test';

import { fallbackLanguage, fileLanguage, localizedPath, pathLanguage, sourceFile } from './languages';
import { orphanTranslations, pagePath } from './page-path';

it('reads the language from the suffix before the extension', () => {
    expect(fileLanguage('./src/getting-started.mdx')).toBe(fallbackLanguage);
    expect(fileLanguage('./src/getting-started.de.mdx')).toBe('de');
    expect(fileLanguage('./src/docs/index.de.md')).toBe('de');
    expect(fileLanguage('./src/views/hooks.de.jsx')).toBe('de');
});

it('treats a suffix that is not a published language as part of the page name', () => {
    expect(fileLanguage('./src/getting-started.fr.mdx')).toBe(fallbackLanguage);
    expect(fileLanguage('./src/de.mdx')).toBe(fallbackLanguage);
    expect(fileLanguage('./src/de/guide.mdx')).toBe(fallbackLanguage);
    expect(pagePath('./src/getting-started.fr.mdx')).toBe('/getting-started.fr');
});

it('gives a translation the URL of its source', () => {
    expect(sourceFile('./src/docs/index.de.mdx')).toBe('./src/docs/index.mdx');
    expect(pagePath('./src/docs/index.de.mdx')).toBe(pagePath('./src/docs/index.mdx'));
    expect(pagePath('./src/getting-started.de.mdx')).toBe('/getting-started');
    expect(pagePath('./src/views/hooks.de.jsx')).toBe('/views/hooks');
});

it('keeps the URLs of pages in the fallback language', () => {
    expect(pagePath('./src/index.jsx')).toBe('');
    expect(pagePath('./src/docs/index.mdx')).toBe('/docs');
    expect(pagePath('./src/components/button.mdx')).toBe('/components/button');
});

it('reads the language from the first path segment only', () => {
    expect(pathLanguage('/de')).toBe('de');
    expect(pathLanguage('/de/')).toBe('de');
    expect(pathLanguage('/de/getting-started')).toBe('de');
    expect(pathLanguage('/')).toBe(fallbackLanguage);
    expect(pathLanguage('/getting-started')).toBe(fallbackLanguage);
    expect(pathLanguage('/deployment')).toBe(fallbackLanguage);
    expect(pathLanguage('/docs/de')).toBe(fallbackLanguage);
});

it('prefixes paths of every language except the fallback', () => {
    expect(localizedPath('/getting-started', 'de')).toBe('/de/getting-started');
    expect(localizedPath('/', 'de')).toBe('/de/');
    expect(localizedPath('', 'de')).toBe('/de');
    expect(localizedPath('/getting-started', fallbackLanguage)).toBe('/getting-started');
    expect(localizedPath('/', fallbackLanguage)).toBe('/');
});

it('round-trips a localized path back to its language', () => {
    expect(pathLanguage(localizedPath('/components/button', 'de'))).toBe('de');
    expect(pathLanguage(localizedPath('/components/button', fallbackLanguage))).toBe(fallbackLanguage);
});

it('reports translations whose source page is missing', () => {
    const files = ['./src/guide.mdx', './src/guide.de.mdx', './src/removed.de.mdx', './src/docs/index.de.mdx'];

    expect(orphanTranslations(files)).toEqual(['./src/removed.de.mdx', './src/docs/index.de.mdx']);
    expect(orphanTranslations(['./src/guide.mdx', './src/guide.de.mdx'])).toEqual([]);
});
