import { AlertDialog } from '@base-ui/react/alert-dialog';
import { CircleX } from 'lucide-react';
import { type ReactNode, useCallback, useRef, useState } from 'react';

import { useConfirmAction } from '../hooks/use-confirm-action.js';
import { useDialogActivity } from '../hooks/use-dialog-activity.js';
import { ConfirmationContext, type ConfirmationOptions } from '../lib/confirmation.js';
import { Button } from '../lib/native-button.js';

/** Owns confirmation rendering and retains failed actions for retry. */
export function ConfirmationProvider({
    children,
    onVisibilityChange,
    onActionError
}: {
    children: ReactNode;
    onVisibilityChange?: (open: boolean) => void;
    onActionError?: (error: unknown) => boolean;
}) {
    const [confirmation, setConfirmation] = useState<{ options: ConfirmationOptions; error: string | null } | null>(
        null
    );
    const { isPending, run } = useConfirmAction();
    const cancel = useRef<HTMLButtonElement>(null);
    useDialogActivity(confirmation !== null, onVisibilityChange);

    // A running server operation cannot be canceled by dismissing or replacing its dialog.
    const show = useCallback(
        (next: ConfirmationOptions) => {
            run(() => setConfirmation({ options: next, error: null }));
        },
        [run]
    );

    function hide() {
        run(() => setConfirmation(null));
    }

    /** Closes only after success and retains failed confirmations for retry. */
    function submit() {
        if (!confirmation) return;
        run(async () => {
            setConfirmation((current) => current && { ...current, error: null });
            try {
                await confirmation.options.onAction();
                setConfirmation(null);
            } catch (error) {
                if (!onActionError?.(error)) {
                    const message = error instanceof Error ? error.message : 'The action failed. Please try again.';
                    setConfirmation((current) => current && { ...current, error: message });
                }
            }
        });
    }

    return (
        <ConfirmationContext.Provider value={show}>
            {children}
            {confirmation && (
                <AlertDialog.Root
                    open
                    onOpenChange={(open) => {
                        if (!open) hide();
                    }}
                >
                    <AlertDialog.Portal>
                        <AlertDialog.Backdrop className="fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
                        <AlertDialog.Popup
                            className="fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-var(--spacing)*20)] w-full max-w-xs -translate-x-1/2 -translate-y-1/2 gap-4 overflow-auto rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
                            initialFocus={cancel}
                            aria-busy={isPending || undefined}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center sm:place-items-start sm:text-left">
                                <AlertDialog.Title className="text-base font-medium">
                                    {confirmation.options.title}
                                </AlertDialog.Title>
                                {confirmation.options.description && (
                                    <AlertDialog.Description className="text-sm text-balance text-muted-foreground md:text-pretty">
                                        {confirmation.options.description}
                                    </AlertDialog.Description>
                                )}
                                {confirmation.error && (
                                    <div
                                        role="alert"
                                        className="flex w-full items-center gap-2.5 rounded-lg border border-destructive/30 bg-destructive/4 px-3 py-2.5 text-sm"
                                    >
                                        <CircleX aria-hidden="true" className="size-4 shrink-0 text-destructive" />
                                        <span className="min-w-0 wrap-anywhere text-muted-foreground">
                                            {confirmation.error}
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end">
                                <Button
                                    ref={cancel}
                                    type="button"
                                    variant="ghost"
                                    disabled={isPending}
                                    focusableWhenDisabled
                                    onClick={hide}
                                >
                                    {confirmation.options.cancelLabel ?? 'Cancel'}
                                </Button>
                                <Button
                                    type="button"
                                    variant={
                                        confirmation.options.actionVariant === 'destructive' ? 'destructive' : 'primary'
                                    }
                                    disabled={isPending}
                                    focusableWhenDisabled
                                    aria-busy={isPending || undefined}
                                    onClick={submit}
                                >
                                    {confirmation.options.actionLabel}
                                </Button>
                                <span role="status" className="sr-only">
                                    {isPending ? 'Loading' : ''}
                                </span>
                            </div>
                        </AlertDialog.Popup>
                    </AlertDialog.Portal>
                </AlertDialog.Root>
            )}
        </ConfirmationContext.Provider>
    );
}
