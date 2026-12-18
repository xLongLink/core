import { FieldFrame } from '../lib/field-layout.js';
import { bindField } from '../lib/binding.js';
import * as fields from '../lib/fields.js';
import type { ComponentProps } from 'react';
import * as select from '../lib/native-select.js';
import type { Select as SelectPrimitive } from '@base-ui/react/select';

/** Owns select composition while preserving single and multiple selection contracts. */
function SelectControl<Multiple extends boolean = false>({
    options,
    placeholder,
    size,
    ref,
    onBlur,
    onFocus,
    ...props
}: fields.FieldProps &
    Pick<
        SelectPrimitive.Root.Props<string, Multiple>,
        | 'name'
        | 'form'
        | 'autoComplete'
        | 'required'
        | 'readOnly'
        | 'disabled'
        | 'multiple'
        | 'value'
        | 'defaultValue'
        | 'onValueChange'
        | 'inputRef'
    > &
    Pick<ComponentProps<typeof select.SelectTrigger>, 'ref' | 'onBlur' | 'onFocus' | 'size'> & {
        options: readonly fields.FormOption[];
        placeholder?: string;
    }) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form}>
            {(attributes) => (
                <select.Select {...control} items={options}>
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

export const Select = bindField(SelectControl, 'choice');
