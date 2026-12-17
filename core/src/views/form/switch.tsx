import { FieldFrame } from './field.js';
import { bindField } from './binding.js';
import type * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as toggle from '../../ui/switch.js';

/** Presents a labeled boolean control without duplicating checked state. */
function SwitchControl({
    label,
    description,
    error,
    size = 'md',
    ...props
}: Omit<ComponentProps<typeof toggle.Switch>, 'children' | 'className' | 'style' | 'render' | 'size'> &
    fields.FieldProps & { size?: 'sm' | 'md' }) {
    return (
        <FieldFrame
            field={{ ...props, label, description, error }}
            disabled={props.disabled}
            form={props.form}
            horizontal
        >
            {(field) => (
                <toggle.Switch
                    {...props}
                    {...field}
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
