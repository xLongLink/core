import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MemoryRouter, useLocation } from 'react-router';

import { Router } from '../src/router';
import { Button, Dropdown } from '../src/ui';
import { actAsync, withMounted } from './render';

it('navigates through the host router from a portaled menu', async () => {
    const user = userEvent.setup();
    function Page() {
        return <output>{useLocation().pathname}</output>;
    }
    await withMounted(
        <MemoryRouter>
            <Router>
                <Dropdown trigger="Account" items={[{ type: 'link', label: 'Team', href: '/team' }]} />
                <Page />
            </Router>
        </MemoryRouter>,
        async (output) => {
            output.querySelector('button')?.focus();
            await actAsync(() => user.keyboard('{ArrowDown}{Enter}'));
            expect(output.querySelector('output')?.textContent).toBe('/team');
        }
    );
});

it('keeps a retry action open and follows a rich link by keyboard', async () => {
    const user = userEvent.setup();
    const retry = vi.fn();
    const follow = vi.fn();
    await withMounted(
        <Dropdown
            trigger="Account"
            side="top"
            items={[
                { type: 'content', content: <p>Workspace</p> },
                { label: 'Retry', onClick: retry, closeOnClick: false },
                { type: 'link', id: 'a', label: 'Team', href: '/a', content: <strong>Team A</strong> },
                { type: 'link', id: 'b', label: 'Team', href: '/b', isExternalLink: true }
            ]}
        />,
        async (output) => {
            const trigger = output.querySelector('button');
            if (!trigger) throw new Error('Missing account trigger');
            trigger.focus();
            await actAsync(() => user.keyboard('{ArrowDown}{Enter}'));
            expect(retry).toHaveBeenCalledOnce();
            expect(trigger.getAttribute('aria-expanded')).toBe('true');
            const link = document.querySelector<HTMLAnchorElement>('a[href="/a"]');
            if (!link) throw new Error('Missing team link');
            expect(link.textContent).toBe('Team A');
            expect(document.querySelector('a[href="/b"]')?.getAttribute('target')).toBe('_blank');
            link.addEventListener('click', (event) => {
                event.preventDefault();
                follow();
            });
            await actAsync(() => user.keyboard('{ArrowDown}{Enter}'));
            expect(follow).toHaveBeenCalledOnce();
        }
    );
});

it('activates a grouped action by keyboard and restores focus without submitting the form', async () => {
    // Arrange
    const user = userEvent.setup();
    const events: string[] = [];
    await withMounted(
        <form
            onSubmit={(event) => {
                event.preventDefault();
                events.push('submit');
            }}
        >
            <Dropdown
                trigger="Actions"
                items={[
                    {
                        type: 'group',
                        label: 'Order',
                        items: [
                            {
                                label: 'Delete',
                                disabled: true,
                                variant: 'destructive',
                                onClick: () => events.push('delete')
                            },
                            { label: 'Edit', shortcut: 'E', onClick: () => events.push('edit') }
                        ]
                    }
                ]}
            />
        </form>,
        async (output) => {
            const trigger = output.querySelector('button');
            if (!trigger) throw new Error('Expected an actions button');
            // Act
            trigger.focus();
            await actAsync(() => user.keyboard('{ArrowDown}'));
            const disabled = document.querySelector<HTMLElement>('[role="menuitem"][aria-disabled="true"]');
            if (!disabled) throw new Error('Expected a disabled action');
            await actAsync(() => user.click(disabled));
            expect(events).toStrictEqual([]);
            await actAsync(() => user.keyboard('e'));
            await actAsync(() => user.keyboard('{Enter}'));
            // Assert
            expect(events).toStrictEqual(['edit']);
            await vi.waitFor(() => expect(document.activeElement).toBe(trigger));
            expect(trigger.getAttribute('aria-expanded')).toBe('false');
        }
    );
});

it('toggles a checkbox without closing and selects a nested radio option', async () => {
    // Arrange
    const user = userEvent.setup();
    function Settings() {
        const [numbers, setNumbers] = useState(false);
        const [density, setDensity] = useState('normal');
        return (
            <>
                <Dropdown
                    trigger={<Button>Settings</Button>}
                    items={[
                        { type: 'checkbox', label: 'Numbers', checked: numbers, onCheckedChange: setNumbers },
                        { type: 'separator' },
                        {
                            type: 'submenu',
                            label: 'Density',
                            items: [
                                {
                                    type: 'radio',
                                    label: 'Density',
                                    value: density,
                                    onValueChange: setDensity,
                                    options: [
                                        { value: 'normal', label: 'Normal' },
                                        { value: 'compact', label: 'Compact' }
                                    ]
                                }
                            ]
                        }
                    ]}
                />
                <output>
                    {numbers ? 'Numbered' : 'Plain'} {density}
                </output>
            </>
        );
    }
    await withMounted(<Settings />, async (output) => {
        const trigger = output.querySelector('button');
        if (!trigger) throw new Error('Expected a settings button');
        // Act
        await actAsync(() => user.click(trigger));
        const checkbox = document.querySelector<HTMLElement>('[role="menuitemcheckbox"]');
        if (!checkbox) throw new Error('Missing checkbox');
        await actAsync(() => user.click(checkbox));
        // Assert
        expect(checkbox.getAttribute('aria-checked')).toBe('true');
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        // Act
        const submenu = document.querySelector<HTMLElement>('[role="menuitem"][aria-haspopup="menu"]');
        if (!submenu) throw new Error('Missing submenu');
        await actAsync(async () => {
            submenu.focus();
            await user.keyboard('{ArrowRight}');
        });
        const compact = [...document.querySelectorAll<HTMLElement>('[role="menuitemradio"]')].find(
            (item) => item.textContent === 'Compact'
        );
        if (!compact) throw new Error('Missing compact option');
        await actAsync(() => user.click(compact));
        // Assert
        expect(output.querySelector('output')?.textContent).toBe('Numbered compact');
    });
});
