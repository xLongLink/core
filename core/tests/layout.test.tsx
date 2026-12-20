import { act, useState } from 'react';
import { withMounted } from './render';
import { it, expect } from 'bun:test';
import { Tabs } from '../src/ui/tabs';
import { Stack } from '../src/ui/stack';
import { Item } from '../src/ui/item';
import { Grid } from '../src/ui/grid';
import { Dashboard } from '../src/layouts/dashboard';

it('keeps dashboard content mounted when collapsed and lets keyboard users skip the sidebar', async () => {
    await withMounted(
        <Dashboard navigation={<a href="/orders">Orders</a>} breadcrumb="Orders">
            <input aria-label="Draft" />
        </Dashboard>,
        async (output) => {
            const trigger = output.querySelector<HTMLButtonElement>('button[aria-controls]');
            const skip = output.querySelector<HTMLAnchorElement>('a[href^="#"]');
            const draft = output.querySelector('input');
            const main = output.querySelector('main');
            if (!trigger || !skip || !draft || !main) throw new Error('Missing dashboard controls');
            draft.value = 'Order 12';

            await act(async () => trigger.click());
            expect(trigger.getAttribute('aria-expanded')).toBe('false');
            expect(output.querySelector('input')).toBe(draft);
            expect(draft.value).toBe('Order 12');

            await act(async () => skip.click());
            expect(document.activeElement).toBe(main);
        }
    );
});

it('keeps a focused draft when an adaptive layout expands', async () => {
    function Example() {
        const [wide, setWide] = useState(false);
        return (
            <Stack as="main" container={wide ? '5xl' : 'xs'}>
                <Grid columns={wide ? 3 : 1}>
                    <Stack direction="horizontal" adaptive>
                        <input aria-label="Company" />
                        <button type="button" disabled={wide} onClick={() => setWide(true)}>
                            Expand
                        </button>
                    </Stack>
                </Grid>
            </Stack>
        );
    }

    await withMounted(<Example />, async (output) => {
        const input = output.querySelector('input');
        const button = output.querySelector('button');
        if (!input || !button) throw new Error('Missing draft controls');
        input.focus();
        input.value = 'Acme';

        await act(async () => button.click());

        expect(button.disabled).toBe(true);
        expect(document.activeElement).toBe(input);
        expect(output.querySelector('main input')).toBe(input);
        expect(input.value).toBe('Acme');
    });
});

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
