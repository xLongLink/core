import type { PublicProps } from '../lib/props.js';
import type { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button as NativeButton } from '../lib/native-button.js';
import { Spinner } from '../lib/spinner.js';
import { useConfirmAction } from '../hooks/use-confirm-action.js';

type ButtonProps = PublicProps<ComponentProps<typeof NativeButton>>;

/** Keeps the button focused and blocks repeat activation until the action settles. */
export function Button({ children, onClick, ...props }: ButtonProps) {
    const form = useFormContext();
    const { isPending, inFlight, run } = useConfirmAction();
    const submitting = props.type === 'submit' && form?.formState.isSubmitting;

    function activate(event: Parameters<NonNullable<ButtonProps['onClick']>>[0]) {
        if (inFlight.current) {
            event.preventDefault();
            return;
        }
        run(() => onClick?.(event));
    }

    return (
        <NativeButton
            {...props}
            onClick={activate}
            disabled={isPending || submitting || props.disabled}
            focusableWhenDisabled={isPending || props.focusableWhenDisabled}
            aria-busy={isPending || props['aria-busy']}
            className="relative"
            style={undefined}
        >
            <span className={isPending ? 'inline-flex items-center gap-[inherit] opacity-0' : 'contents'}>
                {children}
            </span>
            {isPending && <Spinner aria-hidden="true" className="absolute motion-reduce:animate-none" />}
        </NativeButton>
    );
}
