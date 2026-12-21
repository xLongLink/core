import type { ReactElement, ReactNode } from 'react';
import { useController, useFormContext } from 'react-hook-form';

import { FieldContext, fieldMessage, type FieldOptions } from '../lib/binding.js';
import { type ControlAttributes, FieldLayout } from '../lib/field-layout.js';

type CustomFieldProps<Value> = FieldOptions & {
    name: string;
    disabled?: boolean;
    children: (
        control: ControlAttributes & {
            name: string;
            value: Value;
            onChange: (value: Value) => void;
            onBlur: () => void;
            ref: (element: HTMLElement | null) => void;
            disabled?: boolean;
            required?: boolean;
        }
    ) => ReactNode;
};

export function Field<Value = unknown>(props: CustomFieldProps<Value> | (FieldOptions & { children: ReactElement })) {
    if (typeof props.children === 'function') {
        if (!props.name) throw new Error('A custom field requires a name.');
        return (
            <CustomField<Value> {...props} name={props.name}>
                {props.children}
            </CustomField>
        );
    }
    const { children, ...options } = props;
    return <FieldContext.Provider value={options}>{children}</FieldContext.Provider>;
}

function CustomField<Value>({ name, disabled, required, children, ...props }: CustomFieldProps<Value>) {
    const form = useFormContext();
    if (!form) throw new Error('Field requires a surrounding <Form form={form}>.');
    const { field: control, fieldState } = useController({
        name,
        disabled,
        control: form.control,
        rules: { required }
    });
    return (
        <FieldLayout field={{ ...props, error: props.error ?? fieldMessage(fieldState.error) }} disabled={disabled}>
            {(attributes) =>
                children({
                    ...attributes,
                    ...control,
                    required,
                    onChange: (value) => control.onChange({ target: { value } })
                })
            }
        </FieldLayout>
    );
}
