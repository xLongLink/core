import type { AriaAttributes } from 'react';

export type FieldProps = Pick<
    AriaAttributes,
    'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
> & { id?: string; label?: string; description?: string; error?: string };

export type FormOption = { value: string; label: string; disabled?: boolean };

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
