import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldFrame } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import { cn } from '../utils.js';

/* eslint-disable react/no-array-index-key -- Thumb identity must survive changes to its value. */

/** Builds one thumb per value and associates every thumb with field feedback. */
type Props<Value extends number | readonly number[]> = Omit<
    SliderPrimitive.Root.Props<Value>,
    | 'children'
    | 'className'
    | 'style'
    | 'dangerouslySetInnerHTML'
    | 'render'
    | 'ref'
    | 'onBlur'
    | 'onFocus'
    | 'onChange'
    | 'onValueChange'
    | 'name'
> &
    Pick<ComponentProps<typeof SliderThumb>, 'onBlur' | 'onFocus'> & {
        ref?: ComponentProps<typeof SliderThumb>['inputRef'];
        onChange?: (value: Value extends number ? number : Value) => void;
    };
function SliderField<Value extends number | readonly number[] = number>({
    min = 0,
    value,
    defaultValue,
    ref,
    onBlur,
    onFocus,
    onChange,
    ...props
}: Props<Value> & FieldOptions) {
    const { field, control } = fields.splitFieldProps(props);
    const values = value ?? defaultValue ?? min;
    const thumbs = Array.isArray(values) ? values : [values];

    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} group>
            {(attributes) => (
                <SliderPrimitive.Root<Value>
                    data-slot="slider"
                    thumbAlignment="edge"
                    {...control}
                    {...attributes}
                    min={min}
                    value={value}
                    onValueChange={(value) => onChange?.(value)}
                    defaultValue={defaultValue}
                    className="data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full"
                    style={undefined}
                    render={undefined}
                >
                    <SliderControl>
                        <SliderTrack>
                            <SliderRange />
                        </SliderTrack>
                        {thumbs.map((_, index) => (
                            <SliderThumb
                                key={`${attributes.id}-${index}`}
                                index={index}
                                inputRef={index === 0 ? ref : undefined}
                                onBlur={onBlur}
                                onFocus={onFocus}
                                aria-label={
                                    thumbs.length > 1
                                        ? thumbLabel(
                                              attributes['aria-label'] ?? field.label ?? 'Value',
                                              index,
                                              thumbs.length
                                          )
                                        : attributes['aria-label']
                                }
                                aria-labelledby={thumbs.length > 1 ? undefined : attributes['aria-labelledby']}
                                aria-describedby={attributes['aria-describedby']}
                                aria-invalid={attributes['aria-invalid']}
                            />
                        ))}
                    </SliderControl>
                </SliderPrimitive.Root>
            )}
        </FieldFrame>
    );
}

export const Slider = bindField(SliderField, (props) => props.min ?? 0);

function thumbLabel(label: string, index: number, count: number) {
    if (count === 2) return `${index === 0 ? 'Minimum' : 'Maximum'} ${label}`;
    return `${label} ${index + 1}`;
}

function SliderControl({ className, ...props }: SliderPrimitive.Control.Props) {
    return (
        <SliderPrimitive.Control
            className={cn(
                'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
                'data-[orientation=horizontal]:min-h-8 data-[orientation=vertical]:min-w-8',
                'not-data-disabled:cursor-pointer data-disabled:cursor-not-allowed',
                className
            )}
            {...props}
        />
    );
}

function SliderTrack({ className, ...props }: SliderPrimitive.Track.Props) {
    return (
        <SliderPrimitive.Track
            data-slot="slider-track"
            className={cn(
                'relative grow overflow-hidden rounded-full bg-muted select-none data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1',
                className
            )}
            {...props}
        />
    );
}

function SliderRange({ className, ...props }: SliderPrimitive.Indicator.Props) {
    return (
        <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={cn(
                'bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full',
                className
            )}
            {...props}
        />
    );
}

function SliderThumb({ className, ...props }: SliderPrimitive.Thumb.Props) {
    return (
        <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            className={cn(
                'relative block size-3 shrink-0 rounded-full border border-ring bg-background ring-ring/50 transition-colors select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50 dark:bg-foreground',
                className
            )}
            {...props}
        />
    );
}
