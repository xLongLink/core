import { controlProps, type PublicProps } from '../lib/props.js';
import type { ComponentProps } from 'react';
import { FormProvider, type FieldValues, type UseFormReturn } from 'react-hook-form';

export { Controller } from 'react-hook-form';

type NativeProps = PublicProps<
    Omit<ComponentProps<'form'>, 'action' | 'method' | 'encType' | 'target' | 'acceptCharset'>
>;

export function Form<T extends FieldValues, U extends FieldValues>({
    form,
    onReset,
    onSubmit,
    ...props
}: NativeProps & { form?: UseFormReturn<T, unknown, U> }) {
    if (!form) return <form {...controlProps(props)} onReset={onReset} onSubmit={onSubmit} />;

    return (
        <FormProvider {...form}>
            <form
                {...controlProps(props)}
                aria-busy={form.formState.isSubmitting || undefined}
                onSubmit={onSubmit}
                onReset={(event) => {
                    onReset?.(event);
                    if (event.defaultPrevented) return;
                    event.preventDefault();
                    form.reset();
                }}
            />
        </FormProvider>
    );
}
