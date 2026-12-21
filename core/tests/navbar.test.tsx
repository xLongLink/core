import { expect, it } from 'bun:test';

import { Navbar } from '../src/ui/navbar';
import { actAsync, withMounted } from './render';

it('closes mobile navigation without intercepting a modified link click', async () => {
    const width = window.innerWidth;
    try {
        window.innerWidth = 390;
        await withMounted(
            <Navbar brand="Store" href="/" items={[{ label: 'Orders', href: '/orders' }]} />,
            async (root) => {
                const trigger = root.querySelector('button');
                await actAsync(() => trigger?.click());
                const link = document.querySelector('[role="dialog"] a[href="/orders"]');
                expect(link).not.toBeNull();

                const click = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
                await actAsync(() => link?.dispatchEvent(click));

                expect(click.defaultPrevented).toBe(false);
                expect(trigger?.getAttribute('aria-expanded')).toBe('false');
            }
        );
    } finally {
        window.innerWidth = width;
    }
});
