import { createRequire } from 'node:module';
import { expect, it } from 'bun:test';
import { sidebarIcons } from '@xlonglink/core/docs';
import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

// Render linked Core icons with the same React instance they use.
const fromCore = createRequire(import.meta.resolve('@xlonglink/core/docs'));
const { createElement } = fromCore('react');
const { renderToStaticMarkup } = fromCore('react-dom/server');

it('gives each configured navigation glyph a distinct registered icon', async () => {
    const files = Array.from(
        new Bun.Glob('**/*.{md,mdx}').scanSync({ cwd: `${import.meta.dir}/../src`, absolute: true })
    );
    const glyphs = new Set();

    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
        const guide = new VFile({ path: file, value: await Bun.file(file).text() });
        matter(guide);
        const { icon } = guide.data.matter;
        expect(icon, `${file} needs an explicit icon`).toBeDefined();
        expect(Object.hasOwn(sidebarIcons, icon), `${file} needs a registered icon`).toBe(true);
        const glyph = renderToStaticMarkup(createElement(sidebarIcons[icon])).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        expect(glyphs.has(glyph), `${file} reuses another page's glyph`).toBe(false);
        glyphs.add(glyph);
    }
});
