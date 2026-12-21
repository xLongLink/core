import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import { createContext, type FocusEvent, type ReactElement, type Ref, useContext, useEffect, useRef } from 'react';
import { useController, useFormContext } from 'react-hook-form';

import type { FieldProps } from './fields.js';

export type FieldOptions = FieldProps & { name?: string; disabled?: boolean; required?: boolean };
export const FieldContext = createContext<FieldOptions | null>(null);

/** Object and array controls can receive errors below their registered name. */
export function fieldMessage(error: unknown): string | undefined {
    if (!error || typeof error !== 'object') return;
    if ('message' in error && typeof error.message === 'string') return error.message;
    if ('type' in error && typeof error.type === 'string') return;
    for (const child of Object.values(error)) {
        const message = fieldMessage(child);
        if (message) return message;
    }
}

type ControlProps = {
    disabled?: boolean;
    ref?: Ref<HTMLElement>;
    type?: string;
    defaultValue?: unknown;
    onBlur?(event: FocusEvent<HTMLElement>): void;
    onChange?(value: unknown): void;
};

export function bindField<Props extends ControlProps>(
    Control: (props: Props & FieldOptions) => ReactElement,
    initial: (props: Props) => unknown
) {
    function Bound({ props, name }: { props: Props & FieldOptions; name: string }) {
        const { field, fieldState } = useController<Record<string, unknown>>({
            name,
            disabled: props.disabled,
            defaultValue: props.defaultValue ?? initial(props),
            rules: { required: props.required }
        });
        const element = useRef<HTMLElement>(null);
        const ref = useMergedRefs(props.ref, field.ref, element);
        useEffect(() => {
            if (
                props.type === 'file' &&
                element.current instanceof HTMLInputElement &&
                (field.value == null || (Array.isArray(field.value) && field.value.length === 0))
            ) {
                element.current.value = '';
            }
        }, [props.type, field.value]);
        return (
            <Control
                {...props}
                ref={ref}
                disabled={field.disabled ?? props.disabled}
                error={props.error ?? fieldMessage(fieldState.error)}
                aria-invalid={fieldState.invalid || props['aria-invalid']}
                defaultValue={undefined}
                value={field.value}
                onBlur={(event: FocusEvent<HTMLElement>) => {
                    props.onBlur?.(event);
                    field.onBlur();
                }}
                onChange={(value: unknown) => {
                    field.onChange({ target: { value } });
                    props.onChange?.(value);
                }}
            />
        );
    }

    return function FormControl(props: Props) {
        const context = useContext(FieldContext);
        const form = useFormContext();
        const control = { ...props, ...context, disabled: context?.disabled || props.disabled };
        if (!form || !context?.name) return <Control {...control} />;
        return <Bound name={context.name} props={control} />;
    };
}
