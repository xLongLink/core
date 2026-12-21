import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Card } from '../src/ui/card';
import { actAsync, withMounted } from './render';

it('keeps header and footer actions independent of surface activation', async () => {
    const action = vi.fn();
    const edit = vi.fn();
    const user = userEvent.setup();

    await withMounted(
        <Card
            label="Open order"
            onClick={action}
            action={
                <button type="button" onClick={edit}>
                    Details
                </button>
            }
            footer={
                <button type="button" onClick={edit}>
                    Edit
                </button>
            }
        >
            Order contents
        </Card>,
        async (output) => {
            const body = output.querySelector<HTMLElement>('[data-slot="card-content"]');
            const footerAction = output.querySelector<HTMLButtonElement>('[data-slot="card-footer"] button');
            const headerAction = output.querySelector<HTMLButtonElement>('[data-slot="card-action"] button');

            if (!body || !footerAction || !headerAction) throw new Error('Missing card controls');
            await actAsync(async () => user.click(headerAction));
            expect(edit).toHaveBeenCalledOnce();
            expect(action).not.toHaveBeenCalled();
            await actAsync(async () => user.click(footerAction));
            expect(edit).toHaveBeenCalledTimes(2);
            expect(action).not.toHaveBeenCalled();

            await actAsync(async () => user.click(body));
            expect(action).toHaveBeenCalledOnce();
        }
    );
});

it('toggles controlled selection without stealing clicks from nested controls', async () => {
    const nested = vi.fn();
    const changed = vi.fn();

    // Keep the controlled state real so pointer and keyboard toggles must agree.
    function Selection() {
        const [selected, setSelected] = useState(false);

        return (
            <Card
                label="Order"
                selected={selected}
                onSelectedChange={(next) => {
                    changed(next);
                    setSelected(next);
                }}
            >
                <p>Order contents</p>
                <button type="button" onClick={nested}>
                    Remove
                </button>
            </Card>
        );
    }

    await withMounted(<Selection />, async (output) => {
        const user = userEvent.setup();
        const checkbox = output.querySelector('input');
        const text = output.querySelector('p');
        const button = output.querySelector('button');

        if (!checkbox || !text || !button) throw new Error('Expected selection and nested controls');

        await actAsync(async () => {
            await user.click(button);
        });
        expect(nested).toHaveBeenCalledOnce();
        expect(changed).not.toHaveBeenCalled();
        await actAsync(async () => {
            await user.click(text);
        });
        expect(checkbox.checked).toBe(true);
        checkbox.focus();
        await actAsync(async () => {
            await user.keyboard(' ');
        });
        expect(checkbox.checked).toBe(false);
        await actAsync(async () => {
            await user.keyboard('{Enter}');
        });
        expect(checkbox.checked).toBe(true);
        expect(changed.mock.calls).toStrictEqual([[true], [false], [true]]);
    });
});

it('names the native button from the title and supports surface and keyboard activation', async () => {
    const action = vi.fn();
    await withMounted(
        <Card title="Open order" onClick={action}>
            <p>Order</p>
        </Card>,
        async (output) => {
            const user = userEvent.setup();
            const button = output.querySelector('button');
            const text = output.querySelector('p');

            if (!button || !text) throw new Error('Expected action control');

            await actAsync(async () => {
                await user.click(text);
            });
            button.focus();
            await actAsync(async () => {
                await user.keyboard('{Enter} ');
            });
            expect(action).toHaveBeenCalledTimes(3);
            expect(button.getAttribute('aria-label')).toBe('Open order');
        }
    );
});

it('does not activate on text selection or inert surfaces', async () => {
    const action = vi.fn();
    await withMounted(
        <>
            <Card onClick={action}>
                <p>Select this text</p>
            </Card>
            <Card inert aria-hidden="true" onClick={action}>
                <p>Inert</p>
            </Card>
        </>,
        async (output) => {
            const text = output.querySelector('p');
            const inertText = output.querySelector<HTMLElement>('[inert] p');
            if (!text || !inertText) throw new Error('Expected selectable and inert content');
            const selection = document.getSelection();

            if (!selection) throw new Error('Expected text selection support');
            selection.removeAllRanges();
            const range = document.createRange();
            range.selectNodeContents(text);
            selection.addRange(range);

            try {
                await actAsync(() => {
                    text.click();
                });
                expect(action).not.toHaveBeenCalled();
            } finally {
                selection.removeAllRanges();
            }

            await actAsync(() => {
                inertText.click();
            });
            expect(action).not.toHaveBeenCalled();
            await actAsync(() => {
                text.click();
            });
            expect(action).toHaveBeenCalledOnce();
        }
    );
});

it('lets native mouse handlers cancel middle-button navigation from composed content', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const mouseUp = vi.fn((event: React.MouseEvent) => event.preventDefault());

    try {
        await withMounted(
            <Card href="https://example.com/orders" size="sm" onMouseUp={mouseUp}>
                Order
            </Card>,
            async (output) => {
                const content = output.querySelector('[data-slot="card-content"]');

                if (!content) throw new Error('Expected composed content');

                await actAsync(() => {
                    content.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, button: 1 }));
                });
                expect(mouseUp).toHaveBeenCalledOnce();
                expect(open).not.toHaveBeenCalled();
            }
        );
    } finally {
        open.mockRestore();
    }
});
