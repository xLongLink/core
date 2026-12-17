import { FieldFrame } from './field.js';
import { bindField } from './binding.js';
import * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as checkbox from '../../ui/checkbox.js';

/** Keeps checked state and native form participation inside the installed checkbox. */
function CheckboxControl(
    props: Omit<ComponentProps<typeof checkbox.Checkbox>, 'children' | 'className' | 'style' | 'render'> &
        fields.FieldProps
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
