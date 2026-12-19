import React, { act, useState } from 'react';
import { expect, it } from 'bun:test';
import { DocsLayout } from '../src/docs/components';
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
