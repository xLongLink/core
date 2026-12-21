import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { useId } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldFrame, FieldLabel } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import type { PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';

/** Builds a named radio group from string options with independent option labels. */
type Props = Omit<
    fields.ControlProps<PublicProps<RadioGroupPrimitive.Props<string>>>,
    'ref' | 'inputRef' | 'onValueChange'
> & {
    options: readonly fields.FormOption[];
    ref?: RadioGroupPrimitive.Props<string>['inputRef'];
    onChange?: (value: string) => void;
};
function RadioGroupControl({ options, ref, onChange, ...props }: Props & FieldOptions) {
    const optionId = useId();
    const { field, control } = fields.splitFieldProps(props);

    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} group>
            {(attributes) => (
                <RadioGroupRoot
                    {...control}
                    {...attributes}
                    inputRef={ref}
                    onValueChange={(value) => onChange?.(value)}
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
                            <RadioGroupItem
                                id={`${optionId}-${index}`}
                                value={option.value}
                                disabled={option.disabled}
                                aria-invalid={attributes['aria-invalid']}
                            />
                            {option.label}
                        </FieldLabel>
                    ))}
                </RadioGroupRoot>
            )}
        </FieldFrame>
    );
}

export const RadioGroup = bindField<Props>(RadioGroupControl, () => '');

function RadioGroupRoot({ className, ...props }: RadioGroupPrimitive.Props<string>) {
    return <RadioGroupPrimitive data-slot="radio-group" className={cn('grid w-full gap-2', className)} {...props} />;
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
    return (
        <RadioPrimitive.Root
            data-slot="radio-group-item"
            className={cn(
                'group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary',
                'not-disabled:not-data-disabled:not-aria-disabled:cursor-pointer',
                className
            )}
            {...props}
        >
            <RadioPrimitive.Indicator
                data-slot="radio-group-indicator"
                className="flex size-4 items-center justify-center"
            >
                <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
            </RadioPrimitive.Indicator>
        </RadioPrimitive.Root>
    );
}
