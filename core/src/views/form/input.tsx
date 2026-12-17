import { bindField } from './binding.js';
import { FieldLayout } from './field.js';
import * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as input from '../../ui/input.js';

/** Preserves native input events, refs, constraints, and submission with owned field presentation. */
function InputControl(
    props: Omit<ComponentProps<typeof input.Input>, 'children' | 'className' | 'style'> & fields.FieldProps
) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => <input.Input {...control} {...attributes} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Input = bindField(InputControl, 'text');
