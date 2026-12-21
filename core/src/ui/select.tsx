import type { Select as SelectPrimitive } from '@base-ui/react/select';
import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldFrame } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import * as select from '../lib/native-select.js';

/** Owns select composition while preserving single and multiple selection contracts. */
type Props = fields.ChoiceProps &
    Pick<SelectPrimitive.Root.Props<string>, 'form' | 'autoComplete' | 'readOnly' | 'disabled' | 'inputRef'> &
    Pick<ComponentProps<typeof select.SelectTrigger>, 'ref' | 'onBlur' | 'onFocus' | 'size'>;

function SelectControl({ options, placeholder, size, ref, onBlur, onFocus, ...props }: Props & FieldOptions) {
    const { field, control } = fields.splitFieldProps(fields.choiceRoot(props));
    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form}>
            {(attributes) => (
                <select.Select<string, boolean> {...control} items={options}>
                    <select.SelectTrigger
                        {...attributes}
                        ref={ref}
                        onBlur={onBlur}
                        onFocus={onFocus}
                        size={size}
                        className="w-full"
                    >
                        <select.SelectValue placeholder={placeholder} />
                    </select.SelectTrigger>
                    <select.SelectContent>
                        {options.map((option) => (
                            <select.SelectItem key={option.value} value={option.value} disabled={option.disabled}>
                                {option.label}
                            </select.SelectItem>
                        ))}
                    </select.SelectContent>
                </select.Select>
            )}
        </FieldFrame>
    );
}

export const Select = bindField<Props>(SelectControl, fields.initialChoice);
