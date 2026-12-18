import type { PublicProps } from '../lib/props.js';
import { FieldFrame } from '../lib/field-layout.js';
import { bindField } from '../lib/binding.js';
import * as fields from '../lib/fields.js';
import type { ComponentProps } from 'react';
import * as checkbox from '../lib/native-checkbox.js';

/** Keeps checked state and native form participation inside the installed checkbox. */
function CheckboxControl(
    props: Omit<PublicProps<ComponentProps<typeof checkbox.Checkbox>>, 'children'> & fields.FieldProps
) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} horizontal>
            {(attributes) => (
                <checkbox.Checkbox
                    {...control}
                    {...attributes}
                    className={undefined}
                    style={undefined}
                    render={undefined}
                />
            )}
        </FieldFrame>
    );
}

export const Checkbox = bindField(CheckboxControl, 'checked');
