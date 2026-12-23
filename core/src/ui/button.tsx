import type { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';

import { useConfirmAction } from '../hooks/use-confirm-action.js';
import { Button as NativeButton } from '../lib/native-button.js';
import { controlProps, type PublicProps } from '../lib/props.js';
import { Spinner } from '../lib/spinner.js';

type NativeProps = PublicProps<ComponentProps<typeof NativeButton>>;
type ButtonProps = Omit<NativeProps, 'onClick'> & {
    onClick?: (...args: Parameters<NonNullable<NativeProps['onClick']>>) => unknown;
};

/** Keeps the button focused and blocks repeat activation until the action settles. */
export function Button({ children, onClick, ...props }: ButtonProps) {
    const form = useFormContext();
    const { isPending, run } = useConfirmAction();
    const submitting = props.type === 'submit' && form?.formState.isSubmitting;

    function activate(event: Parameters<NonNullable<ButtonProps['onClick']>>[0]) {
        if (!run(() => onClick?.(event))) event.preventDefault();
    }

    return (
        <NativeButton
            {...controlProps(props)}
            onClick={activate}
            disabled={isPending || submitting || props.disabled}
            focusableWhenDisabled={isPending || props.focusableWhenDisabled}
            aria-busy={isPending || props['aria-busy']}
            className="relative min-h-min max-w-full wrap-anywhere whitespace-normal"
        >
            <span className={isPending ? 'inline-flex min-w-0 items-center gap-[inherit] opacity-0' : 'contents'}>
                {children}
            </span>
            {isPending && <Spinner aria-hidden="true" className="absolute" />}
        </NativeButton>
    );
}
