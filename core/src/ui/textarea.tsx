import type { PublicProps } from '../lib/props.js';
import { bindField } from '../lib/binding.js';
import { FieldLayout } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import type { ComponentProps } from 'react';
import * as textarea from '../lib/native-textarea.js';

/** Preserves native textarea behavior with automatically associated field feedback. */
function TextareaControl(
    props: Omit<PublicProps<ComponentProps<typeof textarea.Textarea>>, 'children'> & fields.FieldProps
) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => <textarea.Textarea {...control} {...attributes} className={undefined} style={undefined} />}
        </FieldLayout>
    );
}

export const Textarea = bindField(TextareaControl, 'text');
