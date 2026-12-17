import { bindField } from './binding.js';
import { FieldLayout } from './field.js';
import * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as textarea from '../../ui/textarea.js';

/** Preserves native textarea behavior with automatically associated field feedback. */
function TextareaControl(
    props: Omit<ComponentProps<typeof textarea.Textarea>, 'children' | 'className' | 'style'> & fields.FieldProps
) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => <textarea.Textarea {...control} {...attributes} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Textarea = bindField(TextareaControl, 'text');
