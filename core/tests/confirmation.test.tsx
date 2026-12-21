import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { useConfirm } from '../src/hooks/use-confirm';
import { ConfirmationProvider } from '../src/ui/confirmation';
import { actAsync, withMounted } from './render';

it('keeps keyboard focus usable during a pending destructive confirmation and restores the opener', async () => {
    let finish!: () => void;
    const pending = new Promise<void>((resolve) => {
        finish = resolve;
    });
    const operation = vi.fn(() => pending);
    const activity = vi.fn();

    /** Runs the real confirmation owner. */
    function Probe() {
        const confirm = useConfirm();
        return (
            <button
                type="button"
                onClick={() =>
                    confirm({
                        title: 'Delete order?',
                        actionLabel: 'Delete',
                        actionVariant: 'destructive',
                        onAction: operation
                    })
                }
            >
                Open
            </button>
        );
    }

    await withMounted(
        <ConfirmationProvider onVisibilityChange={activity}>
            <Probe />
        </ConfirmationProvider>,
        async (output) => {
            const events = userEvent.setup();
            const trigger = output.querySelector('button');

            if (!trigger) throw new Error('Missing opener');

            await actAsync(async () => events.click(trigger));
            const modal = document.querySelector('[role="alertdialog"]');

            if (!modal) throw new Error('Missing confirmation');
            expect(activity.mock.calls).toStrictEqual([[true]]);

            const [cancel] = modal.querySelectorAll('button');

            if (!cancel) throw new Error('Missing cancel button');

            expect(document.activeElement).toBe(cancel);
            const submit = modal.querySelectorAll('button')[1];

            if (!submit) throw new Error('Missing submit button');

            await actAsync(async () => events.click(submit));
            expect(document.activeElement).toBe(submit);
            expect(submit.getAttribute('aria-disabled')).toBe('true');
            await actAsync(async () => events.keyboard('{Escape}'));
            expect(document.querySelector('[role="alertdialog"]')).not.toBeNull();
            await actAsync(async () => events.tab({ shift: true }));

            expect(document.activeElement).toBe(cancel);
            expect(cancel.getAttribute('aria-disabled')).toBe('true');
            await actAsync(async () => events.keyboard('{Enter}'));
            expect(document.querySelector('[role="alertdialog"]')).not.toBeNull();
            await actAsync(async () => events.tab());
            expect(document.activeElement).toBe(submit);
            await actAsync(async () => events.keyboard('{Enter} '));
            expect(operation).toHaveBeenCalledOnce();
            await actAsync(() => finish());
            expect(document.querySelector('[role="alertdialog"]')).toBeNull();
            expect(document.activeElement).toBe(trigger);
            expect(activity.mock.calls).toStrictEqual([[true], [false]]);
        }
    );
});

it('retains synchronous failures for retry and commits caller state while the retry is pending', async () => {
    // Arrange
    let finish = () => {};
    const pending = new Promise<void>((resolve) => {
        finish = resolve;
    });
    const operation = vi
        .fn<() => Promise<void>>()
        .mockImplementationOnce(() => {
            throw new Error('Try again');
        })
        .mockReturnValue(pending);

    function Probe() {
        const confirm = useConfirm();
        const [attempts, setAttempts] = useState(0);

        return (
            <>
                <output>{attempts}</output>
                <button
                    type="button"
                    onClick={() =>
                        confirm({
                            title: 'Delete order?',
                            actionLabel: 'Delete',
                            onAction: () => {
                                setAttempts((count) => count + 1);

                                return operation();
                            }
                        })
                    }
                >
                    Open
                </button>
                <button
                    type="button"
                    onClick={() => confirm({ title: 'Replacement', actionLabel: 'Replace', onAction: operation })}
                >
                    Replace
                </button>
            </>
        );
    }

    try {
        await withMounted(<Probe />, async (output) => {
            await actAsync(() => output.querySelector('button')?.click());
            const dialog = document.querySelector('[role="alertdialog"]');
            const submit = dialog?.querySelectorAll('button')[1];
            if (!submit) throw new Error('Missing submit button');

            // Act
            await actAsync(() => submit.click());

            // Assert
            expect(dialog?.textContent).toContain('Try again');
            expect(submit.hasAttribute('aria-busy')).toBe(false);

            await actAsync(() => {
                submit.click();
                submit.click();
            });
            expect(operation).toHaveBeenCalledTimes(2);
            expect(dialog?.textContent).not.toContain('Try again');
            expect(output.querySelector('output')?.textContent).toBe('2');
            expect(submit.getAttribute('aria-busy')).toBe('true');

            await actAsync(() => output.querySelectorAll('button')[1]?.click());
            expect(dialog?.textContent).toContain('Delete order?');
            expect(dialog?.textContent).not.toContain('Replacement');

            await actAsync(() => finish());
            expect(document.querySelector('[role="alertdialog"]')).toBeNull();
        });
    } finally {
        finish();
    }
});

it('discards page confirmations without letting an old action close the next page dialog', async () => {
    // Arrange
    let finish = () => {};
    const pending = new Promise<void>((resolve) => {
        finish = resolve;
    });
    const firstAction = vi.fn(() => pending);
    const secondAction = vi.fn();

    function Page({ name }: { name: string }) {
        const confirm = useConfirm();
        return (
            <button
                type="button"
                data-open
                onClick={() =>
                    confirm({
                        title: `Delete ${name}`,
                        actionLabel: 'Delete',
                        onAction: name === 'first' ? firstAction : secondAction
                    })
                }
            >
                Open
            </button>
        );
    }

    function Scope() {
        const [page, setPage] = useState('first');
        return (
            <>
                <input aria-label="Shell draft" defaultValue="Retained" />
                <button type="button" data-next onClick={() => setPage('second')}>
                    Next page
                </button>
                <ConfirmationProvider key={page}>
                    <Page name={page} />
                </ConfirmationProvider>
            </>
        );
    }

    try {
        await withMounted(<Scope />, async (output) => {
            const draft = output.querySelector('input');
            await actAsync(() => output.querySelector<HTMLButtonElement>('[data-open]')?.click());
            const submit = document.querySelectorAll<HTMLButtonElement>('[role="alertdialog"] button')[1];
            if (!submit) throw new Error('Missing first confirmation');
            await actAsync(() => submit.click());
            expect(firstAction).toHaveBeenCalledOnce();

            // Act
            await actAsync(() => output.querySelector<HTMLButtonElement>('[data-next]')?.click());

            // Assert
            expect(document.querySelector('[role="alertdialog"]')).toBeNull();
            expect(output.querySelector('input')).toBe(draft);
            expect(draft?.value).toBe('Retained');

            await actAsync(() => output.querySelector<HTMLButtonElement>('[data-open]')?.click());
            expect(document.querySelector('[role="alertdialog"]')?.textContent).toContain('Delete second');
            await actAsync(() => finish());
            expect(document.querySelector('[role="alertdialog"]')?.textContent).toContain('Delete second');
            expect(secondAction).not.toHaveBeenCalled();
        });
    } finally {
        finish();
    }
});
