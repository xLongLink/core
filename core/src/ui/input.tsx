import type { ComponentProps } from 'react';

import { bindField, type FieldOptions } from '../lib/binding.js';
import { FieldLayout } from '../lib/field-layout.js';
import * as fields from '../lib/fields.js';
import * as input from '../lib/native-input.js';
import type { PublicProps } from '../lib/props.js';

type Props = Omit<
    fields.ControlProps<PublicProps<ComponentProps<typeof input.Input>>>,
    'type' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked'
> &
    (
        | {
              type?:
                  | 'text'
                  | 'password'
                  | 'email'
                  | 'url'
                  | 'tel'
                  | 'search'
                  | 'number'
                  | 'date'
                  | 'datetime-local'
                  | 'time'
                  | 'month'
                  | 'week'
                  | 'color'
                  | 'hidden';
              value?: string | number;
              defaultValue?: string | number;
              onChange?: (value: string) => void;
          }
        | {
              type: 'file';
              multiple?: false;
              value?: never;
              defaultValue?: never;
              onChange?: (value: File | null) => void;
          }
        | { type: 'file'; multiple: true; value?: never; defaultValue?: never; onChange?: (value: File[]) => void }
    );

function InputControl(props: Props & FieldOptions) {
    const { field, control } = fields.splitFieldProps(props);
    return (
        <FieldLayout field={field} disabled={props.disabled}>
            {(attributes) => (
                <input.Input
                    {...control}
                    {...attributes}
                    value={props.type === 'file' ? undefined : props.value}
                    onChange={({ currentTarget }) => {
                        if (props.type !== 'file') props.onChange?.(currentTarget.value);
                        else if (props.multiple) props.onChange?.(Array.from(currentTarget.files ?? []));
                        else props.onChange?.(currentTarget.files?.[0] ?? null);
                    }}
                    className={undefined}
                    style={undefined}
                />
            )}
        </FieldLayout>
    );
}

export const Input = bindField<Props>(InputControl, (props) =>
    props.type === 'file' ? (props.multiple ? [] : null) : ''
);
