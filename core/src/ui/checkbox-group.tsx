import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group';
import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldFrame, FieldLabel } from '../lib/field-layout.js';
import type { FieldProps, FormOption } from '../lib/fields.js';
import { Checkbox } from '../lib/native-checkbox.js';

type Props = Omit<FieldProps, 'label' | 'description' | 'error'> &
    Pick<ComponentProps<typeof Checkbox>, 'ref' | 'form' | 'readOnly' | 'disabled' | 'onBlur' | 'onFocus'> & {
        options: readonly FormOption[];
        value?: string[];
        defaultValue?: string[];
        onChange?: (value: string[]) => void;
    };

function CheckboxGroupControl({
    options,
    value,
    defaultValue,
    onChange,
    name,
    form,
    disabled,
    readOnly,
    ref,
    onBlur,
    onFocus,
    ...field
}: Props & FieldOptions) {
    const firstEnabled = options.findIndex((option) => !option.disabled);
    return (
        <FieldFrame field={field} disabled={disabled} form={form} group>
            {(attributes) => (
                <CheckboxGroupPrimitive
                    {...attributes}
                    data-slot="checkbox-group"
                    className="grid w-full gap-2"
                    disabled={disabled}
                    value={value}
                    defaultValue={defaultValue}
                    onValueChange={(next) => onChange?.(next)}
                >
                    {options.map((option, index) => (
                        <FieldLabel
                            key={option.value}
                            htmlFor={`${attributes.id}-${index}`}
                            className="cursor-pointer wrap-anywhere has-data-disabled:cursor-not-allowed"
                        >
                            <Checkbox
                                id={`${attributes.id}-${index}`}
                                ref={index === firstEnabled ? ref : undefined}
                                name={name}
                                form={form}
                                value={option.value}
                                disabled={option.disabled}
                                readOnly={readOnly}
                                onBlur={onBlur}
                                onFocus={onFocus}
                                aria-invalid={attributes['aria-invalid']}
                            />
                            {option.label}
                        </FieldLabel>
                    ))}
                </CheckboxGroupPrimitive>
            )}
        </FieldFrame>
    );
}

export const CheckboxGroup = bindField<Props>(CheckboxGroupControl, () => []);
