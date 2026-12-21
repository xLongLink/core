import { expect, it, vi } from 'bun:test';

import userEvent from '@testing-library/user-event';

import { useFilterOptions } from '../src/lib/filters/filters-editors';
import { Filters } from '../src/ui/filters';
import { actAsync, withMounted } from './render';

it('keeps the latest options when superseded loaders ignore cancellation', async () => {
    const pending = new Map<string, { resolve: (label: string) => void; reject: (error: Error) => void }>();
    const field = {
        id: 'city',
        label: 'City',
        loadOptions: (query: string) =>
            new Promise<{ value: string; label: string }[]>((resolve, reject) => {
                pending.set(query, { resolve: (label) => resolve([{ value: label, label }]), reject });
            })
    };

    function Cities() {
        const { items, error, setQuery } = useFilterOptions(field, true, 0);
        return (
            <>
                <input onChange={(event) => setQuery(event.target.value)} />
                <output>{error ? 'Failed' : items[0]?.label}</output>
            </>
        );
    }

    await withMounted(<Cities />, async (root) => {
        const input = root.querySelector('input')!;
        const user = userEvent.setup();
        for (const query of ['', 'p', 'pa']) {
            await actAsync(async () => {
                if (query) await user.type(input, query.slice(-1));
            });
            await vi.waitFor(() => expect(pending.has(query)).toBe(true));
        }
        await actAsync(() => pending.get('pa')!.resolve('Paris'));
        expect(root.textContent).toBe('Paris');
        await actAsync(() => {
            pending.get('p')!.resolve('Porto');
            pending.get('')!.reject(new Error('Late failure'));
        });
        expect(root.textContent).toBe('Paris');
    });
});

it('adds the searched nested field rather than a field with the same id in another branch', async () => {
    // Arrange
    const changes: Parameters<NonNullable<Parameters<typeof Filters>[0]['onQueryChange']>>[] = [];
    const fields = [
        { id: 'shipping', label: 'Shipping', fields: [{ id: 'city', label: 'Shipping city' }] },
        {
            id: 'billing',
            label: 'Billing',
            fields: [
                {
                    id: 'address',
                    label: 'Address',
                    fields: [{ id: 'city', label: 'Invoice city', keywords: ['invoicing'] }]
                }
            ]
        }
    ];

    await withMounted(
        <Filters fields={fields} onQueryChange={(...change) => changes.push(change)} />,
        async (output) => {
            const events = userEvent.setup();
            const add = Array.from(output.querySelectorAll('button')).find(
                (button) => button.textContent === 'Add filter'
            );
            if (!add) throw new Error('Missing Add filter button');

            // Act
            await actAsync(async () => events.click(add));
            const search = document.querySelector<HTMLInputElement>('input[placeholder="Search attributes..."]');
            if (!search) throw new Error('Missing field search');

            await actAsync(async () => events.type(search, 'invoicing'));
            const result = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]')).find((option) =>
                option.textContent?.includes('Invoice city')
            );
            if (!result) throw new Error('Missing nested search result');

            await actAsync(async () => events.click(result));

            // Assert
            expect(changes).toHaveLength(1);
            const change = changes[0];
            if (!change) throw new Error('Missing filter change');

            const [query, details] = change;
            expect(query.rules).toHaveLength(1);
            const rule = query.rules[0];
            if (!rule || rule.type !== 'rule') throw new Error('Missing added filter rule');

            expect(rule.path).toStrictEqual(['billing', 'address', 'city']);
            expect(details.reason).toBe('add');
            expect(details.field?.label).toBe('Invoice city');
            expect(output.textContent).toContain('Invoice city');
            expect(output.textContent).not.toContain('Shipping city');
        }
    );
});
