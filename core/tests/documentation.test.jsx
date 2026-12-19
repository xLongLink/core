import React, { act, createElement, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { DocsLayout, sidebarIcons } from '../src/docs/components';
import { withMounted } from './render';

it('tracks routed children and adjacent pages across navigation', async () => {
    const navigation = [
        { url: '/a', title: 'First' },
        { url: '/b', title: 'Second' }
    ];
    function Router() {
        const [path, setPath] = useState('/a');
        function Link({ to, ...props }) {
            return (
                <a
                    {...props}
                    href={to}
                    onClick={(event) => {
                        event.preventDefault();
                        props.onClick?.(event);
                        setPath(to);
                    }}
                />
            );
        }
        return (
            <DocsLayout navigation={navigation} currentPath={path} link={Link}>
                <h1>{path === '/a' ? 'Get started' : 'Usage'}</h1>
            </DocsLayout>
        );
    }
    await withMounted(<Router />, async (root) => {
        expect(root.querySelector('article h1').textContent).toBe('Get started');
        await act(async () => root.querySelector('a[rel="next"]').click());
        expect(root.querySelector('article h1').textContent).toBe('Usage');
        expect(root.querySelector('[aria-current="page"]').textContent).toBe('Second');
        expect(root.querySelector('a[rel="prev"]').pathname).toBe('/a');
    });
});

it('gives each configured navigation glyph a distinct registered icon', () => {
    const files = import.meta.glob('../../docs/src/**/*.{md,mdx}', { eager: true, query: '?raw', import: 'default' });
    const glyphs = new Set();

    expect(Object.keys(files).length).toBeGreaterThan(0);
    for (const [file, source] of Object.entries(files)) {
        const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1];
        if (!frontmatter) continue;
        const icon = frontmatter?.match(/^icon: (.+)$/m)?.[1];
        expect(icon, `${file} needs an explicit icon`).toBeDefined();
        expect(Object.hasOwn(sidebarIcons, icon), `${file} needs a registered icon`).toBe(true);
        const glyph = renderToStaticMarkup(createElement(sidebarIcons[icon])).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        expect(glyphs.has(glyph), `${file} reuses another page's glyph`).toBe(false);
        glyphs.add(glyph);
    }
});
