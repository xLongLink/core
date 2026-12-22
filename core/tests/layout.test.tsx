import { expect, it } from 'bun:test';

import { useState } from 'react';

import { Dashboard, DashboardLoading } from '../src/layouts/dashboard';
import { Grid } from '../src/ui/grid';
import { Item } from '../src/ui/item';
import { Stack } from '../src/ui/stack';
import { Tabs } from '../src/ui/tabs';
import { actAsync, withMounted } from './render';

it('reserves the viewport only for full-page loading', async () => {
    await withMounted(<DashboardLoading fullPage />, (output) => {
        expect(output.querySelector<HTMLElement>('[role="status"]')?.style.minHeight).toBe('100dvh');
    });
});

it('keeps navigation available while replacing the loader with dashboard content', async () => {
    function Orders() {
        const [loading, setLoading] = useState(true);
        return (
            <Dashboard
                navigation={
                    <button type="button" onClick={() => setLoading(false)}>
                        Orders
                    </button>
                }
                loading={loading && 'Loading orders'}
            >
                <h1>Order history</h1>
            </Dashboard>
        );
    }

    await withMounted(<Orders />, async (output) => {
        const orders = output.querySelector<HTMLButtonElement>('nav button');
        if (!orders) throw new Error('Missing navigation');
        expect(output.querySelector('[role="status"][aria-label="Loading orders"] svg')).not.toBeNull();
        expect(output.querySelector<HTMLElement>('[role="status"]')?.style.minHeight).toBe('');
        expect(output.querySelector('h1')).toBeNull();

        await actAsync(() => orders.click());

        expect(output.querySelector('nav button')).toBe(orders);
        expect(output.querySelector('[role="status"]')).toBeNull();
        expect(output.querySelector('h1')?.textContent).toBe('Order history');
    });
});

it('keeps dashboard content mounted when the sidebar collapses', async () => {
    await withMounted(
        <Dashboard navigation={<a href="/orders">Orders</a>} breadcrumb="Orders">
            <input aria-label="Draft" />
        </Dashboard>,
        async (output) => {
            const trigger = output.querySelector<HTMLButtonElement>('button[aria-controls]');
            const draft = output.querySelector('input');
            if (!trigger || !draft) throw new Error('Missing dashboard controls');
            draft.value = 'Order 12';

            await actAsync(() => trigger.click());
            expect(trigger.getAttribute('aria-expanded')).toBe('false');
            expect(output.querySelector('input')).toBe(draft);
            expect(draft.value).toBe('Order 12');
        }
    );
});

it('keeps a focused draft when an adaptive layout expands', async () => {
    function Example() {
        const [wide, setWide] = useState(false);
        return (
            <Stack as="main" fill container={wide ? 'full' : 1056}>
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
        const container = output.querySelector('main')?.parentElement;
        expect(container?.style.maxWidth).toBe('1056px');

        await actAsync(() => button.click());

        expect(button.disabled).toBe(true);
        expect(container?.style.maxWidth).toBe('');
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
        await actAsync(() => toggle.click());
        expect(selected()).toBe('Active');
        await actAsync(() => toggle.click());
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

            await actAsync(() => window.dispatchEvent(new Event('resize')));
            expect(item.getAttribute('role')).toBe('group');
            expect(item.getAttribute('aria-label')).toBe('Content');

            contentHeight = 101;
            await actAsync(() => window.dispatchEvent(new Event('resize')));
            expect(item.hasAttribute('role')).toBe(false);
            expect(item.hasAttribute('aria-label')).toBe(false);
        }
    );
});
