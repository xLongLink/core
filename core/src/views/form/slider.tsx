import { FieldFrame } from './field.js';
/* oxlint-disable react/no-array-index-key -- Thumb identity must survive changes to its value. */
import { bindField } from './binding.js';
import * as fields from './fields.js';
import type { ComponentProps } from 'react';
import * as slider from '../../ui/slider.js';
import type { Slider as SliderPrimitive } from '@base-ui/react/slider';

/** Builds one thumb per value and associates every thumb with field feedback. */
function SliderControl<Value extends number | readonly number[] = number>({
    min = 0,
    value,
    defaultValue,
    ref,
    onBlur,
    onFocus,
    ...props
}: fields.FieldProps &
    Omit<
        SliderPrimitive.Root.Props<Value>,
        'children' | 'className' | 'style' | 'render' | 'ref' | 'onBlur' | 'onFocus'
    > &
    Pick<ComponentProps<typeof slider.SliderThumb>, 'onBlur' | 'onFocus'> & {
        ref?: ComponentProps<typeof slider.SliderThumb>['inputRef'];
    }) {
    const { field, control } = fields.splitFieldProps(props);
    const values = value ?? defaultValue ?? min;
    const thumbs = Array.isArray(values) ? values : [values];

    return (
        <FieldFrame field={field} disabled={props.disabled} form={props.form} group>
            {(attributes) => (
                <slider.Slider<Value>
                    {...control}
                    {...attributes}
                    min={min}
                    value={value}
                    defaultValue={defaultValue}
                    className={undefined}
                    style={undefined}
                    render={undefined}
                >
                    <slider.SliderControl>
                        <slider.SliderTrack>
                            <slider.SliderRange />
                        </slider.SliderTrack>
                        {thumbs.map((_, index) => (
                            <slider.SliderThumb
                                key={`${attributes.id}-${index}`}
                                index={index}
                                inputRef={index === 0 ? ref : undefined}
                                onBlur={onBlur}
                                onFocus={onFocus}
                                aria-label={
                                    thumbs.length > 1
                                        ? `${attributes['aria-label'] ?? field.label ?? 'Value'} ${index + 1}`
                                        : attributes['aria-label']
                                }
                                aria-labelledby={thumbs.length > 1 ? undefined : attributes['aria-labelledby']}
                                aria-describedby={attributes['aria-describedby']}
                                aria-invalid={attributes['aria-invalid']}
                            />
                        ))}
                    </slider.SliderControl>
                </slider.Slider>
            )}
        </FieldFrame>
    );
}

export const Slider = bindField(SliderControl, 'slider');
