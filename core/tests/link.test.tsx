import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { Save } from 'lucide-react';
import { useState } from 'react';
import { MemoryRouter, useLocation } from 'react-router';

import { Router } from '../src/router';
import { Breadcrumbs } from '../src/ui/breadcrumbs';
import { Button } from '../src/ui/button';
import { Link } from '../src/ui/link';
import { actAsync, withMounted } from './render';

it('uses medium sizing for buttons while inline links stay unsized unless requested', async () => {
    await withMounted(
        <>
            <Button>Save</Button>
            <Button size="md">Save</Button>
            <Button size={null}>Save</Button>
            <Link href="/orders">Orders</Link>
            <Link href="/orders" size={null}>
                Orders
            </Link>
            <Link href="/orders" size="md">
                Orders
            </Link>
        </>,
        (root) => {
            const [button, medium, unsized] = root.querySelectorAll('button');
            expect(button.className).toBe(medium.className);
            expect(button.className).not.toBe(unsized.className);
            const [link, inline, sized] = root.querySelectorAll('a');
            expect(link.className).toBe(inline.className);
            expect(link.className).not.toBe(sized.className);
        }
    );
});

it('turns a breadcrumb ancestor into the current page after navigation', async () => {
    function Trail() {
        const items = [
            { label: 'Store' },
            { label: 'Orders', href: '/orders' },
            { label: 'Order 42', href: '/orders/42' }
        ];
        return <Breadcrumbs items={useLocation().pathname === '/orders' ? items.slice(0, 2) : items} />;
    }

    await withMounted(
        <MemoryRouter basename="/app" initialEntries={['/app/orders/42']}>
            <Router>
                <Trail />
            </Router>
        </MemoryRouter>,
        async (root) => {
            const ancestor = root.querySelector('a');
            if (!ancestor) throw new Error('Missing orders link');
            expect(ancestor.getAttribute('href')).toBe('/app/orders');
            expect(root.querySelector('[aria-current="page"]')?.textContent).toBe('Order 42');

            await actAsync(() => ancestor.click());

            expect(root.querySelector('[aria-current="page"]')?.textContent).toBe('Orders');
            expect(root.querySelector('a')).toBeNull();
            expect(root.textContent).not.toContain('Order 42');
        }
    );
});

it('preserves native destinations and lets a click handler cancel router navigation', async () => {
    function Path() {
        return <output>{useLocation().pathname}</output>;
    }
    await withMounted(
        <MemoryRouter basename="/app" initialEntries={['/app/start']}>
            <Router>
                <Link href="/next" onClick={(event) => event.preventDefault()}>
                    Stay
                </Link>
                <Link href="/download" download="">
                    Download
                </Link>
                <Link href="//example.org">External</Link>
                <Link href="mailto:person@example.org">Email</Link>
                <Link href="/outside" isExternalLink>
                    New tab
                </Link>
                <Link href="/next" target="_blank">
                    Open next in a new tab
                </Link>
                <Path />
            </Router>
        </MemoryRouter>,
        async (root) => {
            const [stay, download, external, email, outside, newTab] = root.querySelectorAll('a');
            expect(download.getAttribute('href')).toBe('/download');
            expect(external.getAttribute('href')).toBe('//example.org');
            expect(email.getAttribute('href')).toBe('mailto:person@example.org');
            expect(outside.getAttribute('href')).toBe('/outside');
            expect(newTab.getAttribute('href')).toBe('/app/next');
            expect(stay.getAttribute('href')).toBe('/app/next');
            await actAsync(() => stay.click());
            expect(root.querySelector('output')?.textContent).toBe('/start');
        }
    );
});

it('keeps focus and removes the destination while a routed link is pending', async () => {
    const { promise, resolve } = Promise.withResolvers<void>();
    await withMounted(
        <MemoryRouter basename="/app" initialEntries={['/app/start']}>
            <Router>
                <Link
                    href="/next"
                    onClick={(event) => {
                        event.preventDefault();
                        return promise;
                    }}
                >
                    Continue
                </Link>
            </Router>
        </MemoryRouter>,
        async (root) => {
            const link = root.querySelector('a');
            if (!link) throw new Error('Missing link');
            link.focus();
            try {
                await actAsync(() => link.click());
                expect(document.activeElement === link).toBe(true);
                expect(link.hasAttribute('href')).toBe(false);
            } finally {
                await actAsync(resolve);
            }
            expect(document.activeElement === link).toBe(true);
            expect(link.getAttribute('href')).toBe('/app/next');
        }
    );
});

it('Button preserves keyboard focus and blocks duplicate actions without submitting the form', async () => {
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
                <Button size="icon-md" aria-label="Save" onClick={action}>
                    <Save aria-hidden="true" />
                </Button>
            </form>,
            async (output) => {
                const control = output.querySelector('button');

                if (!control) throw new Error('Expected action button');

                await actAsync(() => user.tab());
                await actAsync(() => user.keyboard('{Enter}'));
                expect(action).toHaveBeenCalledOnce();
                expect(control.getAttribute('aria-busy')).toBe('true');
                expect(control.getAttribute('aria-label')).toBe('Save');
                expect(document.activeElement).toBe(control);
                await actAsync(() => user.keyboard('{Enter} '));
                await actAsync(() => control.click());
                expect(action).toHaveBeenCalledOnce();
                expect(submit).not.toHaveBeenCalled();

                await actAsync(async () => {
                    release();
                    await pending;
                });
                expect(control.hasAttribute('aria-busy')).toBe(false);
                expect(document.activeElement).toBe(control);
                await actAsync(() => user.keyboard(' '));
                expect(action).toHaveBeenCalledTimes(2);
                expect(submit).not.toHaveBeenCalled();
            }
        );
    } finally {
        release();
    }
});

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
                <Button
                    variant="link"
                    onClick={(event) => {
                        action(event.defaultPrevented);
                        setMessage('Saving');

                        return pending;
                    }}
                >
                    Save
                </Button>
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
