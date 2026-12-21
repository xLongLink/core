import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldFrame } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import * as checkbox from '../lib/native-checkbox.js';

/** Keeps checked state and native form participation inside the installed checkbox. */
type Props = fields.BooleanProps<ComponentProps<typeof checkbox.Checkbox>>;

function CheckboxControl({ value, onChange, ...props }: Props & FieldOptions) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} horizontal>
            {(attributes) => (
                <checkbox.Checkbox
                    {...control}
                    {...attributes}
                    checked={value}
                    onCheckedChange={(checked) => onChange?.(checked)}
                    className={undefined}
                    style={undefined}
                    render={undefined}
                />
            )}
        </FieldFrame>
    );
}

export const Checkbox = bindField<Props>(CheckboxControl, () => false);
