import type { PublicProps } from '../lib/props.js';
import { bindField } from '../lib/binding.js';
import { FieldLayout } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import type { ComponentProps } from 'react';
import * as input from '../lib/native-input.js';

/** Preserves native input events, refs, constraints, and submission with owned field presentation. */
function InputControl(props: Omit<PublicProps<ComponentProps<typeof input.Input>>, 'children'> & fields.FieldProps) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => <input.Input {...control} {...attributes} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Input = bindField(InputControl, 'text');
