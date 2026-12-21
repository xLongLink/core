import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '../src/ui/button';
import { Dialog } from '../src/ui/dialog';
import { Field } from '../src/ui/field';
import { Input } from '../src/ui/input';
import { actAsync, withMounted } from './render';

it('keeps alerts open on outside clicks and allows Escape before submission', async () => {
    const user = userEvent.setup();
    const changed = vi.fn();
    await withMounted(
        <Dialog
            role="alertdialog"
            title="Remove access?"
            defaultOpen
            onOpenChange={changed}
            footer={<Button>Cancel</Button>}
        />,
        async () => {
            const overlay = document.querySelector<HTMLElement>('[data-slot="dialog-overlay"]');
            if (!overlay) throw new Error('Missing alert overlay');
            await actAsync(() => user.click(overlay));
            expect(changed).not.toHaveBeenCalled();
            expect(document.querySelector('[role="alertdialog"]')?.textContent).toContain('Remove access?');
            await actAsync(() => user.keyboard('{Escape}'));
            expect(changed.mock.calls[0]?.[0]).toBe(false);
        }
    );
});

it('closes without submitting and submits from the owned footer', async () => {
    const saved: FormData[] = [];
    const opened = vi.fn();
    const activity = vi.fn();

    function Editor() {
        const [open, setOpen] = useState(false);

        return (
            <Dialog
                onVisibilityChange={activity}
                title="Edit order"
                description="Update the order reference."
                open={open}
                onOpenChange={setOpen}
                trigger={<Button onClick={opened}>Edit</Button>}
                footer={
                    <Button type="submit" form="order-editor">
                        Save
                    </Button>
                }
            >
                <form
                    id="order-editor"
                    onSubmit={(event) => {
                        event.preventDefault();
                        saved.push(new FormData(event.currentTarget));
                        setOpen(false);
                    }}
                >
                    <Field name="reference" label="Reference">
                        <Input defaultValue="PO-871" />
                    </Field>
                </form>
            </Dialog>
        );
    }

    await withMounted(<Editor />, async (output) => {
        const trigger = output.querySelector('button');

        if (!trigger) throw new Error('Expected the connected trigger');
        const user = userEvent.setup();
        await actAsync(() => user.click(trigger));
        const modal = document.querySelector<HTMLElement>('[role="dialog"]');
        const close = modal?.querySelector('[data-slot="dialog-close"]');

        if (!modal || !close) throw new Error('Expected the owned dialog and close action');
        expect(document.getElementById(modal.getAttribute('aria-labelledby') ?? '')?.textContent).toBe('Edit order');
        expect(document.getElementById(modal.getAttribute('aria-describedby') ?? '')?.textContent).toBe(
            'Update the order reference.'
        );
        expect(activity).toHaveBeenLastCalledWith(true);
        const firstInput = modal.querySelector('input');
        expect(document.activeElement).toBe(firstInput);
        await actAsync(() => user.tab({ shift: true }));
        expect(document.activeElement).toBe(close);
        await actAsync(() => user.tab());
        expect(document.activeElement).toBe(firstInput);
        await actAsync(() => user.click(close));
        expect(saved).toStrictEqual([]);
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(document.activeElement).toBe(trigger);
        await actAsync(() => user.click(trigger));
        const input = document.querySelector<HTMLInputElement>('[role="dialog"] input[name="reference"]');
        const save = document.querySelector('[data-slot="dialog-footer"] button');

        if (!input || !save) throw new Error('Expected the form and footer submit action');
        await actAsync(() => user.clear(input));
        await actAsync(() => user.type(input, 'PO-904'));
        await actAsync(() => user.click(save));
        expect(saved).toHaveLength(1);
        expect(saved[0]?.get('reference')).toBe('PO-904');
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(activity).toHaveBeenLastCalledWith(false);
        expect(opened).toHaveBeenCalledTimes(2);
    });
});

it('blocks user dismissal during pending work but permits a caller-controlled successful close', async () => {
    const activity = vi.fn();
    const changes: boolean[] = [];

    function Upload() {
        const [open, setOpen] = useState(false);

        return (
            <Dialog
                onVisibilityChange={activity}
                title="Upload"
                dismissible={false}
                open={open}
                onOpenChange={(value) => {
                    changes.push(value);
                    setOpen(value);
                }}
                trigger={<Button>Upload</Button>}
                footer={<Button onClick={() => setOpen(false)}>Finish</Button>}
            >
                <Field label="Filename">
                    <Input defaultValue="report.pdf" />
                </Field>
            </Dialog>
        );
    }

    await withMounted(<Upload />, async (output) => {
        const trigger = output.querySelector('button');

        if (!trigger) throw new Error('Expected upload trigger');
        const user = userEvent.setup();
        await actAsync(() => user.click(trigger));
        const modal = document.querySelector('[role="dialog"]');
        const backdrop = document.querySelector('[data-slot="dialog-overlay"]');

        if (!modal || !backdrop) throw new Error('Expected pending modal');
        expect(modal.querySelector('[data-slot="dialog-close"]')).toBeNull();
        await actAsync(() => user.keyboard('{Escape}'));
        await actAsync(() => user.click(backdrop));
        expect(document.querySelector('[role="dialog"]')).toBe(modal);
        expect(changes).toStrictEqual([true]);
        expect(activity.mock.calls).toStrictEqual([[true]]);
        const finish = modal.querySelector('[data-slot="dialog-footer"] button');

        if (!finish) throw new Error('Expected the completion action');
        await actAsync(() => user.click(finish));
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(activity).toHaveBeenLastCalledWith(false);
        expect(document.activeElement).toBe(trigger);
    });
});

it('retains an uncontrolled draft and host activity when the caller cancels Escape', async () => {
    const activity = vi.fn();

    await withMounted(
        <Dialog
            onVisibilityChange={activity}
            title="Order details"
            trigger={<Button>Edit</Button>}
            onOpenChange={(_open, details) => {
                if (details.reason === 'escape-key') details.cancel();
            }}
        >
            <Field name="draft" label="Draft">
                <Input defaultValue="Initial" />
            </Field>
        </Dialog>,
        async (output) => {
            const trigger = output.querySelector('button');

            if (!trigger) throw new Error('Expected uncontrolled trigger');
            const user = userEvent.setup();
            await actAsync(() => user.click(trigger));
            const input = document.querySelector<HTMLInputElement>('input[name="draft"]');

            if (!input) throw new Error('Expected draft input');
            await actAsync(() => user.type(input, ' edit'));
            await actAsync(() => user.keyboard('{Escape}'));
            expect(document.querySelector('input[name="draft"]')).toBe(input);
            expect(input.value).toBe('Initial edit');
            expect(activity.mock.calls).toStrictEqual([[true]]);
            const close = document.querySelector('[data-slot="dialog-close"]');

            if (!close) throw new Error('Expected explicit close');
            await actAsync(() => user.click(close));
            expect(document.querySelector('[role="dialog"]')).toBeNull();
            expect(activity).toHaveBeenLastCalledWith(false);
            expect(document.activeElement).toBe(trigger);
            await actAsync(() => user.click(trigger));
            const backdrop = document.querySelector('[data-slot="dialog-overlay"]');

            if (!backdrop) throw new Error('Expected the reopened backdrop');
            await actAsync(() => user.click(backdrop));
            expect(document.querySelector('[role="dialog"]')).toBeNull();
            expect(activity).toHaveBeenLastCalledWith(false);
        }
    );
});

it('reports actual controlled visibility when the caller ignores open and close requests', async () => {
    // Arrange
    const activity = vi.fn();
    const changes = vi.fn();
    const user = userEvent.setup();

    function Editor() {
        const [open, setOpen] = useState(false);

        return (
            <>
                <Button onClick={() => setOpen(true)}>Show editor</Button>
                <Dialog
                    onVisibilityChange={activity}
                    title="Edit draft"
                    open={open}
                    onOpenChange={changes}
                    trigger={<Button>Edit</Button>}
                    footer={<Button onClick={() => setOpen(false)}>Finish</Button>}
                >
                    <Field name="draft" label="Draft">
                        <Input defaultValue="Initial" />
                    </Field>
                </Dialog>
            </>
        );
    }

    await withMounted(<Editor />, async (output) => {
        const trigger = output.querySelector('[data-slot="dialog-trigger"]');
        const show = output.querySelector('button');

        if (!trigger || !show) throw new Error('Expected editor actions');

        // Act
        await actAsync(() => user.click(trigger));

        // Assert
        expect(changes).toHaveBeenLastCalledWith(true, expect.anything());
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(activity).not.toHaveBeenCalled();

        // Act
        await actAsync(() => user.click(show));
        const modal = document.querySelector('[role="dialog"]');
        const input = modal?.querySelector('input');

        if (!modal || !input) throw new Error('Expected the controlled editor');
        await actAsync(() => user.type(input, ' edit'));
        await actAsync(() => user.keyboard('{Escape}'));

        // Assert
        expect(changes).toHaveBeenLastCalledWith(false, expect.anything());
        expect(document.querySelector('[role="dialog"]')).toBe(modal);
        expect(input.value).toBe('Initial edit');
        expect(activity.mock.calls).toStrictEqual([[true]]);
        const finish = modal.querySelector('[data-slot="dialog-footer"] button');

        if (!finish) throw new Error('Expected completion action');

        // Act
        await actAsync(() => user.click(finish));

        // Assert
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(activity.mock.calls).toStrictEqual([[true], [false]]);
    });
});
