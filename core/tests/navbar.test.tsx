import { expect, it, spyOn } from 'bun:test';

import { Navbar } from '../src/ui/navbar';
import { actAsync, withMounted } from './render';

it('removes the open mobile menu without focusing its hidden trigger on desktop', async () => {
    const width = window.innerWidth;
    try {
        window.innerWidth = 390;
        await withMounted(
            <Navbar brand="Store" href="/" items={[{ label: 'Orders', href: '/orders' }]} />,
            async (root) => {
                const trigger = root.querySelector('button');
                if (!trigger) throw new Error('Expected a mobile menu');
                await actAsync(() => trigger.click());
                expect(trigger.getAttribute('aria-expanded')).toBe('true');
                const focus = spyOn(trigger, 'focus');

                await actAsync(() => {
                    window.innerWidth = 1024;
                    window.dispatchEvent(new Event('resize'));
                });

                expect(trigger.isConnected).toBe(false);
                expect(document.querySelector('[role="dialog"]')).toBeNull();
                expect(focus).not.toHaveBeenCalled();
            }
        );
    } finally {
        window.innerWidth = width;
    }
});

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
