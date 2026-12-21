import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '../src/ui/button';
import { Link } from '../src/ui/link';
import { actAsync, withMounted } from './render';

it.each([Link, Button])(
    '%s preserves keyboard focus and blocks duplicate actions without submitting the form',
    async (Action) => {
        let release = () => {};

        const pending = new Promise<void>((resolve) => {
            release = resolve;
        });

        const action = vi.fn(() => pending);
        const submit = vi.fn((event: React.SubmitEvent) => event.preventDefault());
        const user = userEvent.setup();

        try {
            await withMounted(
                <form onSubmit={submit}>
                    <Action onClick={action}>Save</Action>
                </form>,
                async (output) => {
                    const control = output.querySelector('button');

                    if (!control) throw new Error('Expected action button');

                    await actAsync(async () => user.tab());
                    await actAsync(async () => user.keyboard('{Enter}'));
                    expect(action).toHaveBeenCalledOnce();
                    expect(control.getAttribute('aria-busy')).toBe('true');
                    expect(document.activeElement).toBe(control);
                    await actAsync(async () => user.keyboard('{Enter} '));
                    await actAsync(() => control.click());
                    expect(action).toHaveBeenCalledOnce();
                    expect(submit).not.toHaveBeenCalled();

                    await actAsync(async () => {
                        release();
                        await pending;
                    });
                    expect(control.hasAttribute('aria-busy')).toBe(false);
                    expect(document.activeElement).toBe(control);
                    await actAsync(async () => user.keyboard(' '));
                    expect(action).toHaveBeenCalledTimes(2);
                    expect(submit).not.toHaveBeenCalled();
                }
            );
        } finally {
            release();
        }
    }
);

it('commits callback state updates before the returned promise settles', async () => {
    // Arrange
    let release = () => {};

    const pending = new Promise<void>((resolve) => {
        release = resolve;
    });
    const action = vi.fn();

    function Action() {
        const [message, setMessage] = useState('Ready');

        return (
            <>
                <output>{message}</output>
                <Link
                    onClick={(event) => {
                        action(event.defaultPrevented);
                        setMessage('Saving');

                        return pending;
                    }}
                >
                    Save
                </Link>
            </>
        );
    }

    try {
        await withMounted(<Action />, async (output) => {
            const control = output.querySelector('button');
            if (!control) throw new Error('Expected action button');

            // Act
            await actAsync(() => {
                control.click();
                control.click();
            });

            // Assert
            expect(action).toHaveBeenCalledExactlyOnceWith(false);
            expect(output.querySelector('output')?.textContent).toBe('Saving');
            expect(output.querySelector('button')?.getAttribute('aria-busy')).toBe('true');
            await actAsync(async () => {
                release();
                await pending;
            });
            expect(output.querySelector('button')?.hasAttribute('aria-busy')).toBe(false);
        });
    } finally {
        release();
    }
});

it.each([true, false, 'invoice.pdf'])('preserves native download semantics outside Views: %s', async (download) => {
    // Arrange
    await withMounted(
        <Link href="/invoice.pdf" download={download}>
            Invoice
        </Link>,
        async (output) => {
            const anchor = output.querySelector('a');
            if (!anchor) throw new Error('Expected native attachment link');
            let prevented = true;
            output.addEventListener(
                'click',
                (event) => {
                    prevented = event.defaultPrevented;
                    event.preventDefault();
                },
                { once: true }
            );

            // Act
            await actAsync(() => anchor.click());

            // Assert
            expect(prevented).toBe(false);
            expect(anchor.getAttribute('download')).toBe(download === false ? null : download === true ? '' : download);
            expect(anchor.getAttribute('href')).toBe('/invoice.pdf');
        }
    );
});
