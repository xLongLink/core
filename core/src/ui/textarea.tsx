import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldLayout } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import * as textarea from '../lib/native-textarea.js';
import type { PublicProps } from '../lib/props.js';

/** Preserves native textarea behavior with automatically associated field feedback. */
type Props = fields.ControlProps<PublicProps<ComponentProps<typeof textarea.Textarea>>> & {
    onChange?: (value: string) => void;
};
function TextareaControl({ onChange, ...props }: Props & FieldOptions) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => (
                <textarea.Textarea
                    {...control}
                    {...attributes}
                    onChange={(event) => onChange?.(event.currentTarget.value)}
                    className={undefined}
                    style={undefined}
                />
            )}
        </FieldLayout>
    );
}

export const Textarea = bindField<Props>(TextareaControl, () => '');
