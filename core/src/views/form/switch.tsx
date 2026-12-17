import { FieldFrame } from './field.js';
import { bindField } from './binding.js';
import * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as toggle from '../../ui/switch.js';

/** Presents a labeled boolean control without duplicating checked state. */
function SwitchControl({
    size = 'md',
    ...props
}: Omit<ComponentProps<typeof toggle.Switch>, 'children' | 'className' | 'style' | 'render' | 'size'> &
    fields.FieldProps & { size?: 'sm' | 'md' }) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} horizontal>
            {(attributes) => (
                <toggle.Switch
                    {...control}
                    {...attributes}
                    size={size === 'md' ? 'default' : size}
                    className={undefined}
                    style={undefined}
                    render={undefined}
                />
            )}
        </FieldFrame>
    );
}

export const Switch = bindField(SwitchControl, 'checked');
