import { act, useState } from 'react';
import { withMounted } from './render';
import { it, expect } from 'bun:test';
import { Tabs } from '../src/ui/tabs';
import { Stack } from '../src/ui/stack';
import { Item } from '../src/ui/item';

it('falls back when the selected tab becomes disabled and restores it when re-enabled', async () => {
    function Example() {
        const [disabled, setDisabled] = useState(false);
        return (
            <>
                <button type="button" onClick={() => setDisabled(!disabled)}>
                    Toggle history
                </button>
                <Tabs
                    value="history"
                    defaultValue="missing"
                    items={[
                        { value: 'archived', label: 'Archived', disabled: true },
                        { value: 'active', label: 'Active' },
                        { value: 'history', label: 'History', disabled }
                    ]}
                />
            </>
        );
    }

    await withMounted(<Example />, async (output) => {
        const toggle = output.querySelector('button');
        if (!toggle) throw new Error('Missing history toggle');
        const selected = () => output.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
        expect(selected()).toBe('History');
        await act(async () => toggle.click());
        expect(selected()).toBe('Active');
        await act(async () => toggle.click());
        expect(selected()).toBe('History');
    });
});

it('names a scrolling Item only while its retained content overflows', async () => {
    await withMounted(
        <div className="grid h-25 grid-rows-[minmax(0,1fr)]">
            <Stack>
                <Item size="fill" isScrollable>
                    <p>Content</p>
                </Item>
            </Stack>
        </div>,
        async (output) => {
            const item = output.querySelector<HTMLElement>('[data-slot="item"]');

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
