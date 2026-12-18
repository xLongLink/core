import { act, useState } from 'react';
import { withMounted } from './render';
import { it, expect, vi } from 'vitest';
import { Tabs } from '../src/views/layout/tabs';
import { UrlStateContext } from '../src/views/lib/view-capabilities';
import { Stack, StackItem } from '../src/layout/stack';

it('restores controlled tabs from navigation without echoing local selections or resetting a new key', async () => {
    const change = vi.fn();
    function Example() {
        const [id, setId] = useState('orders');
        const [search, setSearch] = useState('?orders=history');
        return (
            <UrlStateContext
                value={{
                    search,
                    keys: ['orders', 'returns'],
                    subscribe: () => () => {},
                    select: (key, value) => setSearch(value ? `?${key}=${value}` : '')
                }}
            >
                <Tabs
                    id={id}
                    value="history"
                    onValueChange={change}
                    items={[
                        { value: 'active', label: 'Active' },
                        { value: 'history', label: 'History' }
                    ]}
                />
                <button onClick={() => setId('returns')}>Returns</button>
                <button onClick={() => setSearch('?returns=history')}>Back</button>
                <button onClick={() => setSearch('')}>Forward</button>
            </UrlStateContext>
        );
    }
    await withMounted(<Example />, async (output) => {
        const click = async (label: string) => {
            const button = [...output.querySelectorAll('button')].find((item) => item.textContent === label);
            if (!button) throw new Error(`Missing ${label}`);
            await act(async () => button.click());
        };
        await click('Active');
        await click('Returns');
        expect(change).toHaveBeenCalledExactlyOnceWith('active');
        await click('Back');
        await click('Forward');
        expect(change.mock.calls).toEqual([['active'], ['active']]);
    });
});

it('names a scrolling StackItem only while its retained content overflows', async () => {
    await withMounted(
        <div className="grid h-25 grid-rows-[minmax(0,1fr)]">
            <Stack>
                <StackItem size="fill" isScrollable>
                    <p>Content</p>
                </StackItem>
            </Stack>
        </div>,
        async (output) => {
            const item = output.querySelector<HTMLElement>('.view-stack-item');

            if (!item) throw new Error('Expected the scroll container');
            let contentHeight = 200;

            // Supply layout measurements missing from Happy DOM, keeping real resize delivery.
            Object.defineProperties(item, {
                clientWidth: { value: 100 },
                clientHeight: { value: 100 },
                scrollWidth: { value: 100 },
                scrollHeight: { get: () => contentHeight }
            });

            await act(async () => window.dispatchEvent(new Event('resize')));
            expect(item.getAttribute('role')).toBe('group');
            expect(item.getAttribute('aria-label')).toBe('Content');

            contentHeight = 101;
            await act(async () => window.dispatchEvent(new Event('resize')));
            expect(item.hasAttribute('role')).toBe(false);
            expect(item.hasAttribute('aria-label')).toBe(false);
        }
    );
});
