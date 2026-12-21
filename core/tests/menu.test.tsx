import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { type SubmitEvent, useEffect, useState } from 'react';

import { Menu } from '../src/ui/menu';
import { actAsync, withMounted } from './render';

it('selects distinct panels for colliding labels and preserves explicit values', async () => {
    const select = vi.fn();
    const user = userEvent.setup();
    const menu = (
        <Menu
            onValueChange={select}
            items={[
                {
                    type: 'group',
                    label: 'Orders',
                    items: [
                        { value: 'summary', label: 'Order details', content: 'Summary' },
                        { value: 'details', label: 'Order details', content: 'Details' },
                        { value: 'translation', label: '詳細', content: 'Translation' },
                        { value: 'order-details-2', label: 'Archived', content: 'Archive' }
                    ]
                }
            ]}
        />
    );

    await withMounted(menu, async (output) => {
        const links = output.querySelectorAll('a');
        await actAsync(() => user.click(links[1]));
        expect(output.textContent).toContain('Details');
        await actAsync(() => user.click(links[2]));
        expect(output.textContent).toContain('Translation');
        await actAsync(() => user.click(links[3]));
        expect(select).toHaveBeenLastCalledWith('order-details-2');
        expect(output.textContent).toContain('Archive');
    });
});

it('mounts only selected content and responds to both user selection and an external fragment change', async () => {
    const loaded: string[] = [];
    const unloaded: string[] = [];
    const user = userEvent.setup();

    function Orders() {
        useEffect(() => {
            loaded.push('orders');

            return () => {
                unloaded.push('orders');
            };
        }, []);

        return <input aria-label="Order draft" />;
    }

    function Archive() {
        useEffect(() => {
            loaded.push('archive');

            return () => {
                unloaded.push('archive');
            };
        }, []);

        return <p>Archived orders</p>;
    }

    function Probe() {
        const [hash, setHash] = useState('');

        return (
            <>
                {' '}
                <button type="button" onClick={() => setHash('#unknown')}>
                    Unknown fragment
                </button>
                <Menu
                    value={hash.slice(1)}
                    onValueChange={(id) => setHash(`#${id}`)}
                    items={[
                        {
                            type: 'group',
                            label: 'Workspace',
                            items: [
                                { value: 'orders', label: 'Orders', content: <Orders /> },
                                { value: 'archive', label: 'Archive', content: <Archive /> }
                            ]
                        }
                    ]}
                />
            </>
        );
    }

    await withMounted(<Probe />, async (output) => {
        expect(loaded).toStrictEqual(['orders']);
        const archive = output.querySelector<HTMLAnchorElement>('a[href="#archive"]');

        if (!archive) throw new Error('Expected archive navigation');
        await actAsync(() => user.click(archive));
        expect(loaded).toStrictEqual(['orders', 'archive']);
        expect(unloaded).toStrictEqual(['orders']);
        expect(output.querySelector('input')).toBeNull();
        expect(output.querySelector('a[aria-current="page"]')).toBe(archive);

        const external = output.querySelector('button');

        if (!external) throw new Error('Expected the external fragment update');
        await actAsync(() => user.click(external));
        expect(unloaded).toStrictEqual(['orders', 'archive']);
        expect(output.querySelector('input[aria-label="Order draft"]')).not.toBeNull();
        expect(output.querySelector('a[aria-current="page"]')?.getAttribute('href')).toBe('#orders');
    });
});

it('retains the draft when expanding navigation and keeps it expanded during editing', async () => {
    const user = userEvent.setup();

    await withMounted(
        <Menu
            items={[
                {
                    type: 'group',
                    label: 'Workspace',
                    items: [
                        { value: 'orders', label: 'Orders', content: <input aria-label="Order draft" /> },
                        {
                            type: 'submenu',
                            label: 'Advanced',
                            icon: 'database',
                            items: [{ value: 'billing', label: 'Billing', content: 'Billing settings' }]
                        }
                    ]
                }
            ]}
        />,
        async (output) => {
            const input = output.querySelector<HTMLInputElement>('input');
            const trigger = output.querySelector<HTMLButtonElement>('button');
            const navigation = output.querySelector('nav');

            if (!input || !trigger) throw new Error('Expected draft input and disclosure');
            expect(trigger.getAttribute('aria-expanded')).toBe('false');
            await actAsync(() => user.type(input, 'Retained'));
            await actAsync(() => user.click(trigger));
            expect(input.value).toBe('Retained');
            expect(trigger.getAttribute('aria-expanded')).toBe('true');
            await actAsync(() => user.type(input, ' order'));

            expect(output.querySelector('nav')).toBe(navigation);
            expect(output.querySelector('input')).toBe(input);
            expect(input.value).toBe('Retained order');
            expect(trigger.getAttribute('aria-expanded')).toBe('true');
        }
    );
});

it('supports keyboard disclosure without submitting and leaves modified or canceled links to their owner', async () => {
    const select = vi.fn();
    const submit = vi.fn((event: SubmitEvent) => event.preventDefault());
    const user = userEvent.setup();

    await withMounted(
        <form onSubmit={submit}>
            <Menu
                value="billing"
                onValueChange={select}
                items={[
                    {
                        type: 'group',
                        label: 'Workspace',
                        items: [
                            {
                                type: 'submenu',
                                label: 'Advanced',
                                defaultOpen: true,
                                items: [{ value: 'billing', label: 'Billing', content: 'Billing settings' }]
                            }
                        ]
                    }
                ]}
            />
        </form>,
        async (output) => {
            const trigger = output.querySelector('button');
            const link = output.querySelector<HTMLAnchorElement>('a[href="#billing"]');

            if (!trigger || !link) throw new Error('Expected the billing navigation');
            expect(trigger.getAttribute('aria-expanded')).toBe('true');
            await actAsync(async () => {
                trigger.focus();
                await user.keyboard('{Enter}');
            });
            expect(trigger.getAttribute('aria-expanded')).toBe('false');
            await actAsync(() => user.keyboard('{Enter}'));
            expect(trigger.getAttribute('aria-expanded')).toBe('true');
            await actAsync(() => user.tab());
            expect(document.activeElement).toBe(link);
            expect(submit).not.toHaveBeenCalled();

            const modified = new MouseEvent('click', { button: 0, ctrlKey: true, bubbles: true, cancelable: true });
            await actAsync(() => {
                link.dispatchEvent(modified);
            });
            expect(modified.defaultPrevented).toBe(false);
            expect(select).not.toHaveBeenCalled();
            link.addEventListener('click', (event) => event.preventDefault(), { capture: true, once: true });
            await actAsync(() => user.click(link));
            expect(select).not.toHaveBeenCalled();
            await actAsync(() => user.click(link));
            expect(select).toHaveBeenCalledExactlyOnceWith('billing');
        }
    );
});

it('preserves explicit fragments when selecting nested items', async () => {
    const select = vi.fn();

    await withMounted(
        <Menu
            value="tax-fees-2026"
            onValueChange={select}
            items={[
                {
                    type: 'group',
                    label: 'Workspace',
                    items: [
                        {
                            type: 'submenu',
                            label: 'Finance',
                            items: [
                                {
                                    value: 'tax-fees-2026',
                                    label: '  Tax & fees (2026)!  ',
                                    content: <p>Tax settings</p>
                                }
                            ]
                        },
                        { value: 'later', label: 'Later', content: <p>Later settings</p> }
                    ]
                }
            ]}
        />,
        async (output) => {
            const link = output.querySelector<HTMLAnchorElement>('a[aria-current="page"]');

            if (!link) throw new Error('Expected the tax navigation');
            expect(link.getAttribute('href')).toBe('#tax-fees-2026');
            expect(output.querySelector('p')?.textContent).toBe('Tax settings');
            await actAsync(() => {
                link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
            });
            expect(select).toHaveBeenCalledExactlyOnceWith('tax-fees-2026');
        }
    );
});
