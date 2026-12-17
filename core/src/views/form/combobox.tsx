import { FieldFrame } from './field.js';
import { bindField } from './binding.js';
import * as fields from './fields.js';
import { useRef, type ComponentProps } from 'react';
import * as combobox from '../../ui/combobox.js';
import type { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';

/** Keeps search, keyboard selection, and chips inside a single options-based control. */
function ComboboxControl<Multiple extends boolean = false>({
    options,
    placeholder,
    emptyText = 'No results',
    ref,
    onBlur,
    onFocus,
    ...props
}: fields.FieldProps &
    Pick<
        ComboboxPrimitive.Root.Props<string, Multiple>,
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
        | 'inputValue'
        | 'onInputValueChange'
    > &
    Pick<ComponentProps<typeof combobox.ComboboxInput>, 'ref' | 'onBlur' | 'onFocus'> & {
        options: readonly fields.FormOption[];
        placeholder?: string;
        emptyText?: string;
    }) {
    const anchor = useRef<HTMLDivElement | null>(null);
    const { field, control } = fields.splitFieldProps(props);

    // Keep the first option authoritative when values repeat.
    const optionsByValue = new Map<string, fields.FormOption>();
    for (const option of options) {
        if (!optionsByValue.has(option.value)) optionsByValue.set(option.value, option);
    }

    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form}>
            {(attributes) => (
                <combobox.Combobox
                    {...control}
                    items={options.map((option) => option.value)}
                    itemToStringLabel={(value) => optionsByValue.get(value)?.label ?? value}
                >
                    {props.multiple ? (
                        <combobox.ComboboxChips ref={anchor}>
                            <combobox.ComboboxValue>
                                {(values: string[]) => (
                                    <>
                                        {values.map((value) => {
                                            const option = optionsByValue.get(value);
                                            const label = option?.label ?? value;

                                            return (
                                                <combobox.ComboboxChip key={value} aria-label={label}>
                                                    {label}
                                                </combobox.ComboboxChip>
                                            );
                                        })}
                                        <combobox.ComboboxChipsInput
                                            {...attributes}
                                            ref={ref}
                                            onBlur={onBlur}
                                            onFocus={onFocus}
                                            placeholder={placeholder}
                                            disabled={props.disabled}
                                        />
                                    </>
                                )}
                            </combobox.ComboboxValue>
                        </combobox.ComboboxChips>
                    ) : (
                        <combobox.ComboboxInput
                            showClear
                            {...attributes}
                            ref={ref}
                            onBlur={onBlur}
                            onFocus={onFocus}
                            placeholder={placeholder}
                            disabled={props.disabled}
                        />
                    )}
                    <combobox.ComboboxContent anchor={props.multiple ? anchor : undefined}>
                        <combobox.ComboboxEmpty>{emptyText}</combobox.ComboboxEmpty>
                        <combobox.ComboboxList>
                            {(value: string) => {
                                const option = optionsByValue.get(value);
                                if (!option) return null;

                                return (
                                    <combobox.ComboboxItem key={value} value={value} disabled={option.disabled}>
                                        {option.label}
                                    </combobox.ComboboxItem>
                                );
                            }}
                        </combobox.ComboboxList>
                    </combobox.ComboboxContent>
                </combobox.Combobox>
            )}
        </FieldFrame>
    );
}

export const Combobox = bindField(ComboboxControl, 'choice');
