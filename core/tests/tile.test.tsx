import { expect, it, vi } from 'bun:test';

import { useState } from 'react';
import { MemoryRouter, useLocation } from 'react-router';

import { Router } from '../src/router';
import { Tile } from '../src/ui/tile';
import { actAsync, withMounted } from './render';

it('replaces a loading tile with a link that respects the router basename', async () => {
    function Example() {
        const [loading, setLoading] = useState(true);
        return (
            <>
                <button type="button" onClick={() => setLoading(false)}>
                    Load
                </button>
                <Tile loading={loading} href="/orders" icon="boxes" label="Orders" />
                <output>{useLocation().pathname}</output>
            </>
        );
    }

    await withMounted(
        <MemoryRouter basename="/app" initialEntries={['/app/']}>
            <Router>
                <Example />
            </Router>
        </MemoryRouter>,
        async (root) => {
            expect(root.querySelector('a')).toBeNull();
            expect(root.querySelector('[aria-hidden="true"] [data-slot="skeleton"]')).not.toBeNull();

            await actAsync(() => root.querySelector('button')?.click());
            const link = root.querySelector('a');
            expect(link?.getAttribute('href')).toBe('/app/orders');
            expect(root.querySelector('[data-slot="skeleton"]')).toBeNull();
            await actAsync(() => link?.click());
            expect(root.querySelector('output')?.textContent).toBe('/orders');
        }
    );
});

it('invokes the named action without submitting its form or exposing a loading action', async () => {
    const create = vi.fn();
    const submit = vi.fn();
    await withMounted(
        <form onSubmit={submit}>
            <Tile loading />
            <Tile icon="plus" aria-label="Create" variant="outline" onClick={create} />
        </form>,
        async (root) => {
            expect(root.querySelectorAll('button')).toHaveLength(1);
            await actAsync(() => root.querySelector<HTMLButtonElement>('button[aria-label="Create"]')?.click());
            expect(create).toHaveBeenCalledTimes(1);
            expect(submit).not.toHaveBeenCalled();
        }
    );
});
