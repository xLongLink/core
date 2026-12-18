import { fieldMessage } from '../lib/binding.js';
import type { FieldProps } from '../lib/fields.js';
import { FieldLayout, type ControlAttributes } from '../lib/field-layout.js';
import { useController, useFormContext } from 'react-hook-form';
import type { ReactNode } from 'react';

type CustomFieldProps<Value> = FieldProps & {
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
        }
    ) => ReactNode;
};

export function Field<Value = unknown>({ name, disabled, children, ...props }: CustomFieldProps<Value>) {
    const form = useFormContext();
    if (!form) throw new Error('Field requires a surrounding <Form form={form}>.');
    const { field: control, fieldState } = useController({ name, disabled, control: form.control });
    return (
        <FieldLayout field={{ ...props, error: props.error ?? fieldMessage(fieldState.error) }} disabled={disabled}>
            {(attributes) =>
                children({ ...attributes, ...control, onChange: (value) => control.onChange({ target: { value } }) })
            }
        </FieldLayout>
    );
}
