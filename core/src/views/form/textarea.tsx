import { bindField } from './binding.js';
import { FieldLayout } from './field.js';
import type * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as textarea from '../../ui/textarea.js';

/** Preserves native textarea behavior with automatically associated field feedback. */
function TextareaControl({
    label,
    description,
    error,
    ...props
}: Omit<ComponentProps<typeof textarea.Textarea>, 'children' | 'className' | 'style'> & fields.FieldProps) {
    return (
        <FieldLayout field={{ ...props, label, description, error }} disabled={props.disabled}>
            {(field) => <textarea.Textarea {...props} {...field} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Textarea = bindField(TextareaControl, 'text');
