import type { AriaAttributes } from 'react';

export type FieldProps = Pick<
    AriaAttributes,
    'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
> & { id?: string; label?: string; description?: string; error?: string };

export type FormOption = { value: string; label: string; disabled?: boolean };

export type ChoiceProps = ChoiceValue &
    Omit<FieldProps, 'label' | 'description' | 'error'> & { options: readonly FormOption[]; placeholder?: string };

type ChoiceValue =
    | {
          multiple?: false;
          value?: string | null;
          defaultValue?: string | null;
          onChange?: (value: string | null) => void;
      }
    | {
          multiple: true;
          value?: readonly string[];
          defaultValue?: readonly string[];
          onChange?: (value: string[]) => void;
      };

export function initialChoice({ multiple }: ChoiceProps) {
    return multiple ? [] : null;
}

export function choiceRoot<Props extends ChoiceValue>(control: Props) {
    const { onChange: _onChange, ...props } = control;
    return {
        ...props,
        onValueChange(value: string | string[] | null) {
            if (Array.isArray(value)) {
                if (control.multiple) control.onChange?.(value);
            } else if (!control.multiple) control.onChange?.(value);
        }
    };
}

export type ControlProps<Props> = Omit<Props, 'children' | 'name' | 'required' | 'onChange'>;

export type BooleanProps<Props> = Pick<
    Props,
    Extract<keyof Props, 'form' | 'ref' | 'onFocus' | 'onBlur' | 'disabled' | 'readOnly' | 'id' | `aria-${string}`>
> & { value?: boolean; onChange?: (value: boolean) => void };

export function splitFieldProps<Props extends FieldProps>({
    id,
    label,
    description,
    error,
    'aria-label': ariaLabel,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    ...control
}: Props) {
    return {
        field: {
            id,
            label,
            description,
            error,
            'aria-label': ariaLabel,
            'aria-labelledby': labelledBy,
            'aria-describedby': describedBy,
            'aria-invalid': invalid
        },
        control
    };
}
