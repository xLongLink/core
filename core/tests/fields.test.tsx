import { expect, it, vi } from 'bun:test';

import { within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import {
    Checkbox,
    CheckboxGroup,
    Combobox,
    Field,
    Form,
    Input,
    RadioGroup,
    Select,
    Slider,
    Switch,
    Textarea
} from '../src/ui';
import { actAsync, withMounted } from './render';

it('focuses the invalid text field and preserves its descriptions after correction', async () => {
    function EmailForm() {
        const form = useForm({ defaultValues: { email: '' } });

        return (
            <Form form={form} noValidate onSubmit={form.handleSubmit(() => {})}>
                <p id="policy">Only work accounts.</p>
                <Field
                    name="email"
                    required
                    id="email"
                    label="Email"
                    description="Your account email."
                    aria-describedby="policy"
                    error={form.formState.errors.email && 'Enter a work email.'}
                >
                    <Input />
                </Field>
                <button type="submit">Save</button>
            </Form>
        );
    }

    await withMounted(<EmailForm />, async (output) => {
        const input = output.querySelector('input');
        const save = output.querySelector('button[type="submit"]');

        if (!input || !save) throw new Error('Expected the email form');
        const user = userEvent.setup();
        await actAsync(() => user.click(save));
        expect(document.activeElement).toBe(input);
        expect(input.getAttribute('aria-invalid')).toBe('true');
        expect(document.getElementById('email-error')?.textContent).toBe('Enter a work email.');
        expect(input.getAttribute('aria-describedby')?.split(' ')).toStrictEqual([
            'policy',
            'email-description',
            'email-error'
        ]);

        await actAsync(() => user.type(input, 'mara@example.com'));
        expect(input.getAttribute('aria-invalid')).not.toBe('true');
        expect(input.getAttribute('aria-describedby')?.split(' ')).toStrictEqual(['policy', 'email-description']);
        expect(document.getElementById('email-error')).toBeNull();
    });
});

it.each([Input, Textarea])(
    'preserves explicit accessibility attributes when field feedback changes',
    async (Control) => {
        // Arrange
        function Example() {
            const [value, setValue] = useState('');

            return (
                <>
                    <h2 id="account-heading">Account email</h2>
                    <p id="account-policy">Only work accounts.</p>
                    <Field
                        id="account-email"
                        label="Email"
                        description="Your account email."
                        aria-describedby="account-policy"
                        error={value ? undefined : 'Enter a work email.'}
                    >
                        <Control
                            aria-label="Work email"
                            aria-labelledby="account-heading"
                            aria-invalid="grammar"
                            value={value}
                            onChange={setValue}
                        />
                    </Field>
                </>
            );
        }

        await withMounted(<Example />, async (output) => {
            const control = output.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
            if (!control) throw new Error('Expected an editable email field');
            const user = userEvent.setup();
            expect(control.getAttribute('aria-invalid')).toBe('true');

            // Act
            await actAsync(() => user.type(control, 'mara@example.com'));

            // Assert
            expect(control.id).toBe('account-email');
            expect(control.labels?.[0]?.textContent).toBe('Email');
            expect(control.getAttribute('aria-label')).toBe('Work email');
            expect(control.getAttribute('aria-labelledby')).toBe('account-heading');
            expect(control.getAttribute('aria-describedby')?.split(' ')).toStrictEqual([
                'account-policy',
                'account-email-description'
            ]);
            expect(control.getAttribute('aria-invalid')).toBe('grammar');
            expect(document.getElementById('account-email-error')).toBeNull();
        });
    }
);

it.each([Select, Combobox, RadioGroup])(
    'focuses the owned control when form validation rejects an empty selection',
    async (Control) => {
        const saved: string[] = [];

        function Example() {
            const form = useForm({ defaultValues: { plan: '' } });

            return (
                <form
                    onSubmit={(event) => {
                        void form.handleSubmit((values) => {
                            saved.push(values.plan);
                        })(event);
                    }}
                    noValidate
                >
                    <Controller
                        name="plan"
                        control={form.control}
                        rules={{ required: 'Choose a plan.' }}
                        render={({ field, fieldState }) => (
                            <Field name={field.name} label="Plan" error={fieldState.error?.message}>
                                <Control
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    value={field.value}
                                    onChange={field.onChange}
                                    options={[{ value: 'team', label: 'Team' }]}
                                />
                            </Field>
                        )}
                    />
                    <button type="submit">Save</button>
                </form>
            );
        }

        await withMounted(<Example />, async (output) => {
            const save = output.querySelector('button[type="submit"]');

            if (!save) throw new Error('Expected submit control');
            const user = userEvent.setup();
            await actAsync(() => user.click(save));
            expect(saved).toStrictEqual([]);
            expect(output.querySelector('[role="alert"]')?.textContent).toBe('Choose a plan.');
            expect(document.activeElement?.matches('[role="combobox"], [role="radio"], input[type="radio"]')).toBe(
                true
            );
        });
    }
);

it.each([Select, Combobox])(
    'submits multiple values, excludes disabled fields, and restores defaults on reset',
    async (Control) => {
        await withMounted(
            <form>
                <p id="teams-policy">Choose your teams.</p>
                <Field name="teams" label="Teams" description="Teams with access." aria-describedby="teams-policy">
                    <Control
                        multiple
                        defaultValue={['design']}
                        options={[
                            { value: 'design', label: 'Design' },
                            { value: 'engineering', label: 'Engineering' }
                        ]}
                    />
                </Field>
                <Field name="excluded" label="Unavailable" disabled>
                    <Control multiple defaultValue={['private']} options={[{ value: 'private', label: 'Private' }]} />
                </Field>
                <button type="reset">Reset</button>
            </form>,
            async (output) => {
                const form = output.querySelector('form');
                const trigger = output.querySelector<HTMLElement>('[role="combobox"]');
                const reset = output.querySelector<HTMLButtonElement>('button[type="reset"]');

                if (!form || !trigger || !reset) throw new Error('Expected a multiple-selection form');
                const id = trigger.id;
                const labelledBy = trigger.getAttribute('aria-labelledby');
                const describedBy = trigger.getAttribute('aria-describedby');
                const user = userEvent.setup();
                await actAsync(() => user.click(trigger));
                await vi.waitFor(() =>
                    expect(
                        Array.from(document.querySelectorAll('[role="option"]')).some(
                            (option) => option.textContent === 'Engineering'
                        )
                    ).toBe(true)
                );
                const engineering = Array.from(document.querySelectorAll('[role="option"]')).find(
                    (option) => option.textContent === 'Engineering'
                );

                if (!engineering) throw new Error('Expected Engineering option');
                await actAsync(() => user.click(engineering));
                await vi.waitFor(() =>
                    expect(new FormData(form).getAll('teams')).toStrictEqual(['design', 'engineering'])
                );
                expect(new FormData(form).has('excluded')).toBe(false);
                await actAsync(() => user.keyboard('{Escape}'));
                form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
                await actAsync(() => user.click(reset));
                expect(new FormData(form).getAll('teams')).toStrictEqual(['design', 'engineering']);
                await actAsync(() => user.click(reset));
                await vi.waitFor(() => expect(new FormData(form).getAll('teams')).toStrictEqual(['design']));
                const restored = output.querySelector<HTMLElement>('[role="combobox"]');
                expect(restored?.id).toBe(id);
                expect(restored?.getAttribute('aria-labelledby')).toBe(labelledBy);
                expect(document.getElementById(labelledBy ?? '')?.textContent).toBe('Teams');
                expect(restored?.getAttribute('aria-describedby')).toBe(describedBy);
                expect(describedBy?.split(' ').map((id) => document.getElementById(id)?.textContent)).toStrictEqual([
                    'Choose your teams.',
                    'Teams with access.'
                ]);
                expect(
                    output.querySelector('[data-slot="select-value"]')?.textContent ??
                        output.querySelector('[data-slot="combobox-chip"]')?.textContent
                ).toContain('Design');
            }
        );
    }
);

it('submits checked options under one name and restores the initial selection on reset', async () => {
    // Arrange
    const user = userEvent.setup();
    await withMounted(
        <form>
            <Field name="teams" label="Teams">
                <CheckboxGroup
                    defaultValue={['design']}
                    options={[
                        { value: 'design', label: 'Design' },
                        { value: 'engineering', label: 'Engineering' },
                        { value: 'private', label: 'Private', disabled: true }
                    ]}
                />
            </Field>
            <button type="reset">Reset</button>
        </form>,
        async (output) => {
            const form = output.querySelector('form');
            if (!form) throw new Error('Expected a team selection form');
            const group = within(form).getByRole('group', { name: 'Teams' });

            // Act
            await actAsync(() => user.click(within(group).getByText('Engineering')));
            await actAsync(() => user.click(within(group).getByText('Private')));

            // Assert
            expect(new FormData(form).getAll('teams')).toStrictEqual(['design', 'engineering']);
            await actAsync(() => user.click(within(form).getByText('Reset')));
            expect(new FormData(form).getAll('teams')).toStrictEqual(['design']);
        }
    );
});

it('focuses the first available checkbox on validation and submits the corrected selection', async () => {
    // Arrange
    const saved: string[][] = [];
    function Example() {
        const form = useForm<{ teams: string[] }>();
        return (
            <Form
                form={form}
                onSubmit={form.handleSubmit(({ teams }) => {
                    saved.push(teams);
                })}
            >
                <Field name="teams" label="Teams" required>
                    <CheckboxGroup
                        options={[
                            { value: 'private', label: 'Private', disabled: true },
                            { value: 'design', label: 'Design' },
                            { value: 'engineering', label: 'Engineering' }
                        ]}
                    />
                </Field>
                <button type="submit">Save</button>
            </Form>
        );
    }
    await withMounted(<Example />, async (output) => {
        const user = userEvent.setup();
        const save = within(output).getByText('Save');
        const design = within(output).getByRole('checkbox', { name: 'Design' });

        // Act
        await actAsync(() => user.click(save));
        expect(saved).toStrictEqual([]);
        expect(document.activeElement).toBe(design);
        await actAsync(() => user.click(design));
        expect(design.getAttribute('aria-checked')).toBe('true');
        await actAsync(() => user.click(within(output).getByRole('checkbox', { name: 'Engineering' })));
        await actAsync(() => user.click(design));
        await actAsync(() => user.click(save));

        // Assert
        expect(saved).toStrictEqual([['engineering']]);
    });
});

it.each([Checkbox, Switch])('submits boolean changes and restores the form default', async (Control) => {
    const saved = vi.fn();
    const changed = vi.fn();
    function Preferences() {
        const form = useForm({ defaultValues: { approved: true, locked: true } });
        return (
            <Form
                form={form}
                onSubmit={form.handleSubmit((values) => {
                    saved(values);
                })}
            >
                <Field name="approved" label="Approved">
                    <Control onChange={changed} />
                </Field>
                <Field name="locked" label="Locked" disabled>
                    <Control />
                </Field>
                <button type="submit">Save</button>
                <button type="reset">Reset</button>
            </Form>
        );
    }
    await withMounted(<Preferences />, async (output) => {
        const control = output.querySelector('[role="checkbox"], [role="switch"]');
        const save = output.querySelector('[type="submit"]');
        const reset = output.querySelector('[type="reset"]');
        if (!control || !save || !reset) throw new Error('Missing preferences controls');
        const user = userEvent.setup();
        await actAsync(() => user.click(control));
        expect(changed).toHaveBeenCalledWith(false);
        await actAsync(() => user.click(save));
        expect(saved).toHaveBeenCalledWith({ approved: false });
        await actAsync(() => user.click(reset));
        expect(control.getAttribute('aria-checked')).toBe('true');
    });
});

it.each([Checkbox, Switch])(
    'resets a field associated with an external form without changing its label',
    async (Control) => {
        // Arrange
        await withMounted(
            <>
                <form id="preferences">
                    <button type="reset">Reset</button>
                </form>
                <Field name="updates" label="Updates">
                    <Control form="preferences" />
                </Field>
            </>,
            async (output) => {
                const form = output.querySelector('form');
                const control = output.querySelector<HTMLElement>('[role="checkbox"], [role="switch"]');
                const reset = output.querySelector('button[type="reset"]');
                if (!form || !control || !reset) throw new Error('Expected preferences and an associated control');
                const id = output.querySelector('label')?.htmlFor;
                if (!id) throw new Error('Expected a label associated with the native control');
                const user = userEvent.setup();

                // Act
                await actAsync(() => user.click(control));
                expect(new FormData(form).has('updates')).toBe(true);
                await actAsync(() => user.click(reset));

                // Assert
                const restored = output.querySelector<HTMLElement>('[role="checkbox"], [role="switch"]');
                const nativeControl = output.querySelector<HTMLInputElement>('input[name="updates"]');
                expect(new FormData(form).has('updates')).toBe(false);
                expect(output.querySelector('label')?.htmlFor).toBe(id);
                expect(nativeControl?.id).toBe(id);
                expect(nativeControl?.form).toBe(form);
                expect(document.getElementById(restored?.getAttribute('aria-labelledby') ?? '')?.textContent).toBe(
                    'Updates'
                );
            }
        );
    }
);

it('searches option labels, recovers from no results, and submits a value rather than the search text', async () => {
    await withMounted(
        <form>
            <Field name="assignee" label="Assignee">
                <Combobox
                    emptyText="No matching people"
                    options={[
                        { value: 'person-42', label: 'Mara Lind' },
                        { value: 'person-93', label: 'Elena Rossi' }
                    ]}
                />
            </Field>
        </form>,
        async (output) => {
            const input = output.querySelector<HTMLInputElement>('[role="combobox"]');
            const form = output.querySelector('form');

            if (!input || !form) throw new Error('Expected searchable selection');
            const user = userEvent.setup();
            const trigger = output.querySelector<HTMLButtonElement>('[aria-label="Show options"]');
            if (!trigger) throw new Error('Expected a named combobox trigger');
            await actAsync(() => user.click(trigger));
            await vi.waitFor(() => expect(input.getAttribute('aria-expanded')).toBe('true'));
            await actAsync(() => user.type(input, 'Unavailable'));
            await vi.waitFor(() =>
                expect(document.querySelector('[data-slot="combobox-empty"]')?.textContent).toBe('No matching people')
            );
            expect(new FormData(form).get('assignee')).not.toBe('Unavailable');
            await actAsync(() => user.clear(input));
            await actAsync(() => user.type(input, 'Elena'));
            await vi.waitFor(() =>
                expect(document.querySelector('[data-slot="combobox-item"]')?.textContent).toBe('Elena Rossi')
            );
            await actAsync(() => user.keyboard('{ArrowDown}{Enter}'));
            await vi.waitFor(() => expect(new FormData(form).get('assignee')).toBe('person-93'));
            expect(input.value).toBe('Elena Rossi');
            const clear = output.querySelector<HTMLButtonElement>('[aria-label="Clear selection"]');
            if (!clear) throw new Error('Expected a named clear button');
            await actAsync(() => user.click(clear));
            expect(input.value).toBe('');
            expect(new FormData(form).get('assignee')).not.toBe('person-93');
        }
    );
});

it('keeps controlled radio selection and option labels associated after a caller update', async () => {
    function Preferences() {
        const [plan, setPlan] = useState('solo');

        return (
            <form>
                <Field name="plan" label="Plan">
                    <RadioGroup
                        value={plan}
                        onChange={setPlan}
                        options={[
                            { value: 'solo', label: 'Solo' },
                            { value: 'unavailable', label: 'Unavailable', disabled: true },
                            { value: 'team', label: 'Team' }
                        ]}
                    />
                </Field>
                <output>{plan}</output>
            </form>
        );
    }

    await withMounted(<Preferences />, async (output) => {
        const form = output.querySelector('form');
        const team = Array.from(output.querySelectorAll('label')).find((label) => label.textContent === 'Team');
        const solo = output.querySelector<HTMLElement>('[role="radio"]');

        if (!form || !team || !solo) throw new Error('Expected labeled plan choices');
        const user = userEvent.setup();
        await actAsync(() => user.click(team));
        expect(output.querySelector('output')?.textContent).toBe('team');
        expect(new FormData(form).get('plan')).toBe('team');
        await actAsync(() => user.keyboard('{ArrowLeft}'));
        expect(output.querySelector('output')?.textContent).toBe('solo');
        expect(new FormData(form).get('plan')).toBe('solo');
    });
});

it('keeps the first duplicate combobox option authoritative and refreshes labels when options change', async () => {
    function Example() {
        const [updated, setUpdated] = useState(false);

        return (
            <form>
                <Field name="teams" label="Teams">
                    <Combobox
                        multiple
                        defaultValue={['design', 'retired']}
                        options={[
                            { value: 'design', label: updated ? 'Product design' : 'Design', disabled: true },
                            { value: 'design', label: 'Duplicate design' },
                            { value: 'engineering', label: 'Engineering' }
                        ]}
                    />
                </Field>
                <button type="button" onClick={() => setUpdated(true)}>
                    Refresh
                </button>
            </form>
        );
    }

    await withMounted(<Example />, async (output) => {
        const input = output.querySelector<HTMLInputElement>('[role="combobox"]');
        const form = output.querySelector('form');
        const refresh = Array.from(output.querySelectorAll('button')).find(
            (button) => button.textContent === 'Refresh'
        );

        if (!input || !form || !refresh) throw new Error('Expected team selection and refresh control');
        expect(output.querySelector('[data-slot="combobox-chip"][aria-label="Design"]')).not.toBeNull();
        expect(output.querySelector('[data-slot="combobox-chip"][aria-label="retired"]')).not.toBeNull();
        const user = userEvent.setup();
        await actAsync(() => user.click(input));
        await vi.waitFor(() => {
            const design = Array.from(document.querySelectorAll('[role="option"]')).find(
                (option) => option.textContent === 'Design'
            );
            expect(design).toBeDefined();
        });
        const listbox = document.querySelector('[role="listbox"]');

        if (!listbox) throw new Error('Expected team options');
        expect(listbox.textContent).not.toContain('Duplicate design');
        const designOptions = Array.from(listbox.querySelectorAll('[role="option"]')).filter(
            (option) => option.textContent === 'Design'
        );

        expect(designOptions).toHaveLength(1);
        expect(designOptions[0].getAttribute('aria-disabled')).toBe('true');
        await actAsync(() => user.click(designOptions[0]));
        expect(new FormData(form).getAll('teams')).toStrictEqual(['design', 'retired']);
        await actAsync(() => user.keyboard('{Escape}'));
        await actAsync(() => user.click(refresh));
        await vi.waitFor(() =>
            expect(output.querySelector('[data-slot="combobox-chip"][aria-label="Product design"]')).not.toBeNull()
        );
        expect(new FormData(form).getAll('teams')).toStrictEqual(['design', 'retired']);
    });
});

/** Supplies slider layout measurements that Happy DOM cannot calculate. */
function measureSlider(form: HTMLFormElement | null) {
    for (const thumb of form?.querySelectorAll<HTMLElement>('[data-slot="slider-thumb"]') ?? []) {
        thumb.getBoundingClientRect = () => new DOMRect(0, 0, 12, 12);
        if (thumb.parentElement) thumb.parentElement.getBoundingClientRect = () => new DOMRect(0, 0, 200, 20);
    }
}

it('submits one keyboard-edited value from the labeled scalar slider example', async () => {
    await withMounted(
        <form ref={measureSlider}>
            <Field name="progress" label="Progress" description="Percentage complete.">
                <Slider defaultValue={60} min={0} max={100} step={1} />
            </Field>
        </form>,
        async (output) => {
            const form = output.querySelector('form');
            const input = output.querySelector('input[type="range"]');

            if (!form || !input) throw new Error('Expected a progress slider');
            expect(output.querySelectorAll('input[type="range"]')).toHaveLength(1);
            expect(document.getElementById(input.getAttribute('aria-labelledby') ?? '')?.textContent).toBe('Progress');
            expect(document.getElementById(input.getAttribute('aria-describedby') ?? '')?.textContent).toMatch(/\S/);

            const user = userEvent.setup();
            await actAsync(async () => {
                await user.tab();
                await user.keyboard('{ArrowRight}');
            });
            expect(new FormData(form).getAll('progress')).toStrictEqual(['61']);
        }
    );
});

it('preserves thumb focus and range values while editing the internally composed slider', async () => {
    function Range() {
        const [value, setValue] = useState([20, 80]);

        return (
            <form ref={measureSlider}>
                <Field name="range" label="Budget" description="Choose a budget range.">
                    <Slider value={value} onChange={setValue} min={0} max={100} step={5} />
                </Field>
                <output>{value.join(',')}</output>
            </form>
        );
    }

    await withMounted(<Range />, async (output) => {
        const input = output.querySelector<HTMLInputElement>('input[type="range"]');

        if (!input) throw new Error('Expected a range slider');
        const user = userEvent.setup();
        await actAsync(() => user.tab());
        const focused = document.activeElement;
        await actAsync(() => user.keyboard('{ArrowRight}{ArrowRight}'));
        expect(output.querySelector('output')?.textContent).toBe('30,80');
        expect(document.activeElement).toBe(focused);
        const thumbs = Array.from(output.querySelectorAll<HTMLInputElement>('input[type="range"]'));
        expect(thumbs.map((thumb) => thumb.getAttribute('aria-label'))).toStrictEqual([
            'Minimum Budget',
            'Maximum Budget'
        ]);
        for (const thumb of thumbs) {
            expect(document.getElementById(thumb.getAttribute('aria-describedby') ?? '')?.textContent).toBe(
                'Choose a budget range.'
            );
        }
        expect(
            Array.from(output.querySelectorAll<HTMLInputElement>('input[type="range"]'), (thumb) => thumb.value)
        ).toStrictEqual(['30', '80']);
    });
});
