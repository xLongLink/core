import { cva, type VariantProps } from 'class-variance-authority';
import { Fragment, type ReactNode, type Ref, useEffect, useId, useRef, useState } from 'react';

import { cn } from '../utils.js';
import type { FieldProps } from './fields.js';

const fieldVariants = cva('group/field flex w-full min-w-0 gap-2 wrap-anywhere data-[invalid=true]:text-destructive', {
    variants: {
        orientation: {
            vertical: 'flex-col *:w-full [&>.sr-only]:w-auto',
            horizontal:
                'flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
            responsive:
                'flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px'
        }
    },
    defaultVariants: { orientation: 'vertical' }
});

function Field({
    className,
    orientation = 'vertical',
    ...props
}: React.ComponentProps<'div'> & VariantProps<typeof fieldVariants>) {
    return (
        <div
            role="group"
            data-slot="field"
            data-orientation={orientation}
            className={cn(fieldVariants({ orientation }), className)}
            {...props}
        />
    );
}

function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="field-content"
            className={cn('group/field-content flex flex-1 flex-col gap-0.5 leading-snug', className)}
            {...props}
        />
    );
}

export function FieldLabel({ className, ...props }: React.ComponentProps<'label'>) {
    return (
        <label
            htmlFor={props.htmlFor}
            data-slot="field-label"
            className={cn(
                'items-center text-sm font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
                'group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10',
                'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col',
                className
            )}
            {...props}
        />
    );
}

function FieldTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="field-label"
            className={cn(
                'flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50',
                className
            )}
            {...props}
        />
    );
}

function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
    return (
        <p
            data-slot="field-description"
            className={cn(
                'text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5',
                'last:mt-0 nth-last-2:-mt-1',
                '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
                className
            )}
            {...props}
        />
    );
}

function FieldError({ id, children }: { id: string; children: string }) {
    return (
        <div role="alert" data-slot="field-error" id={id} className="text-sm font-normal text-destructive">
            {children}
        </div>
    );
}
export type ControlAttributes = Required<Pick<FieldProps, 'id'>> &
    Omit<FieldProps, 'id' | 'label' | 'description' | 'error'>;

type FieldLayoutProps = {
    field: FieldProps;
    disabled?: boolean;
    horizontal?: boolean;
    group?: boolean;
    children: (attributes: ControlAttributes) => ReactNode;
};

/** Restores composite control state after an uncanceled form reset. */
export function FieldFrame({ form, children, ...props }: FieldLayoutProps & { form?: string }) {
    const root = useRef<HTMLDivElement | null>(null);
    const [reset, setReset] = useState(0);

    useEffect(() => {
        const owner = root.current?.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
            'input, textarea, select'
        );
        const formElement = form
            ? root.current?.ownerDocument.getElementById(form)
            : (owner?.form ?? root.current?.closest('form'));
        let mounted = true;
        const onReset = (event: Event) => {
            queueMicrotask(() => {
                if (mounted && !event.defaultPrevented) setReset((value) => value + 1);
            });
        };

        formElement?.addEventListener('reset', onReset);
        return () => {
            mounted = false;
            formElement?.removeEventListener('reset', onReset);
        };
    }, [form]);

    return (
        <FieldLayout {...props} ref={root}>
            {(attributes) => <Fragment key={reset}>{children(attributes)}</Fragment>}
        </FieldLayout>
    );
}

/** Owns field presentation without changing the control's lifecycle. */
export function FieldLayout({
    field: props,
    disabled,
    ref,
    horizontal = false,
    group = false,
    children
}: FieldLayoutProps & { ref?: Ref<HTMLDivElement> }) {
    const generatedId = useId();
    const { label, description, error } = props;
    const id = props.id ?? generatedId;
    const attributes: ControlAttributes = {
        id,
        'aria-label': props['aria-label'],
        'aria-labelledby': props['aria-labelledby'] ?? (label ? `${id}-label` : undefined),
        'aria-describedby':
            [
                props['aria-describedby'],
                description ? `${id}-description` : undefined,
                error ? `${id}-error` : undefined
            ]
                .filter(Boolean)
                .join(' ') || undefined,
        'aria-invalid': error ? true : props['aria-invalid']
    };
    const control = children(attributes);
    const feedback = (
        <>
            {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
            {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
        </>
    );
    const heading = label ? (
        group ? (
            <FieldTitle id={`${id}-label`}>{label}</FieldTitle>
        ) : (
            <FieldLabel
                id={`${id}-label`}
                htmlFor={id}
                className={
                    horizontal ? 'cursor-pointer group-data-[disabled=true]/field:cursor-not-allowed' : undefined
                }
            >
                {label}
            </FieldLabel>
        )
    ) : null;

    return (
        <Field
            ref={ref}
            orientation={horizontal ? 'horizontal' : 'vertical'}
            data-disabled={disabled}
            data-invalid={Boolean(error)}
        >
            {horizontal ? (
                <>
                    {control}
                    {(heading || description || error) && (
                        <FieldContent>
                            {heading}
                            {feedback}
                        </FieldContent>
                    )}
                </>
            ) : (
                <>
                    {heading}
                    {control}
                    {feedback}
                </>
            )}
        </Field>
    );
}
