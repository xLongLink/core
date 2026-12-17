import { useId } from 'react';
import { FieldFrame } from './field.js';
import { bindField } from './binding.js';
import * as fields from './fields.js';
import { FieldLabel } from '../../ui/field.js';
import * as radio from '../../ui/radio-group.js';
import type { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';

/** Builds a named radio group from string options with independent option labels. */
function RadioGroupControl({
    options,
    ref,
    ...props
}: fields.FieldProps &
    Omit<RadioGroupPrimitive.Props<string>, 'children' | 'className' | 'style' | 'render' | 'ref' | 'inputRef'> & {
        options: readonly fields.FormOption[];
        ref?: RadioGroupPrimitive.Props<string>['inputRef'];
    }) {
    const optionId = useId();
    const { field, control } = fields.splitFieldProps(props);

    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} group>
            {(attributes) => (
                <radio.RadioGroup
                    {...control}
                    {...attributes}
                    inputRef={ref}
                    className={undefined}
                    style={undefined}
                    render={undefined}
                >
                    {options.map((option, index) => (
                        <FieldLabel
                            key={option.value}
                            htmlFor={`${optionId}-${index}`}
                            className="cursor-pointer has-data-disabled:cursor-not-allowed"
                        >
                            <radio.RadioGroupItem
                                id={`${optionId}-${index}`}
                                value={option.value}
                                disabled={option.disabled}
                                aria-invalid={attributes['aria-invalid']}
                            />
                            {option.label}
                        </FieldLabel>
                    ))}
                </radio.RadioGroup>
            )}
        </FieldFrame>
    );
}

export const RadioGroup = bindField(RadioGroupControl, 'choice');
