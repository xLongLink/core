import { expect, it } from 'bun:test';

import { evaluate } from '@mdx-js/mdx';
import { useState } from 'react';
import * as runtime from 'react/jsx-runtime';

import { DocsLayout, DocsTabs } from '../src/docs';
import { remarkTabs } from '../src/remark';
import { actAsync, withMounted } from './render';

it('switches from a titled fence to a tab with prose and code without consuming inline colons', async () => {
    const source = `::::tabs

\`\`\`bash title="Local"
run
\`\`\`

:::tab{label="Server"}

Open main:app on localhost:8000.

\`\`\`bash
deploy
\`\`\`

:::

::::`;
    const { default: Guide } = await evaluate(source, { ...runtime, remarkPlugins: [remarkTabs] });
    await withMounted(<Guide components={{ DocsTabs }} />, async (root) => {
        expect(root.querySelector('pre').textContent.trim()).toBe('run');
        const server = root.querySelectorAll('[role="tab"]')[1];
        expect(server.textContent).toBe('Server');

        await actAsync(() => server.click());

        const panel = root.querySelector('[role="tabpanel"]:not([hidden])');
        expect(panel.textContent).toContain('main:app on localhost:8000');
        expect(panel.querySelector('pre').textContent.trim()).toBe('deploy');
    });
});

it('tracks routed children and adjacent pages across navigation', async () => {
    const navigation = [
        { url: '/a', title: 'First' },
        { url: '/b', title: 'Second' }
    ];
    function Router() {
        const [path, setPath] = useState('/a');
        // eslint-disable-next-line react/no-unstable-nested-components -- This fixture binds the router state to the link.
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
                >
                    {props.children}
                </a>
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
        await actAsync(() => root.querySelector('a[rel="next"]').click());
        expect(root.querySelector('article h1').textContent).toBe('Usage');
        expect(root.querySelector('[aria-current="page"]').textContent).toBe('Second');
        expect(root.querySelector('a[rel="prev"]').pathname).toBe('/a');
    });
});
