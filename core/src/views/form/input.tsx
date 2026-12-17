import { bindField } from './binding.js';
import { FieldLayout } from './field.js';
import type * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as input from '../../ui/input.js';

/** Preserves native input events, refs, constraints, and submission with owned field presentation. */
function InputControl({
    label,
    description,
    error,
    ...props
}: Omit<ComponentProps<typeof input.Input>, 'children' | 'className' | 'style'> & fields.FieldProps) {
    return (
        <FieldLayout field={{ ...props, label, description, error }} disabled={props.disabled}>
            {(field) => <input.Input {...props} {...field} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Input = bindField(InputControl, 'text');
