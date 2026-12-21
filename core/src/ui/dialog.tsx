import { AlertDialog } from '@base-ui/react/alert-dialog';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import * as React from 'react';

import { useDialogActivity } from '../hooks/use-dialog-activity.js';
import { Button } from '../lib/native-button.js';
import { cn } from '../utils.js';

const sizes = { sm: 'w-md', md: 'w-xl', lg: 'h-140 w-240', full: 'h-[95dvh] w-[95dvw]' };

function DialogPopup({
    open,
    onVisibilityChange,
    ...props
}: ComponentProps<'div'> & { open: boolean; onVisibilityChange?: (open: boolean) => void }) {
    useDialogActivity(open, onVisibilityChange);
    return <div {...props} />;
}

/** Owns modal layout and dismissal while retaining native focus. */
export function Dialog({
    open,
    defaultOpen,
    onVisibilityChange,
    onOpenChange,
    title,
    role = 'dialog',
    size = 'md',
    layout = 'default',
    description,
    trigger,
    footer,
    children,
    dismissible = true
}: Pick<DialogPrimitive.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & {
    title: string;
    role?: 'dialog' | 'alertdialog';
    onVisibilityChange?: (open: boolean) => void;
    size?: keyof typeof sizes;
    layout?: 'default' | 'custom';
    description?: string;
    trigger?: ReactElement;
    footer?: ReactNode;
    children?: ReactNode;
    dismissible?: boolean;
}) {
    if (!Object.hasOwn(sizes, size)) throw new Error('Dialog size must be sm, md, lg, or full.');
    if (layout !== 'default' && layout !== 'custom') throw new Error('Dialog layout must be default or custom.');
    const standard = layout === 'default';
    const hasBody = children != null && children !== false;
    const alert = role === 'alertdialog';
    const Root = alert ? AlertDialog.Root : DialogPrimitive.Root;
    const showCloseButton = dismissible && !alert;

    return (
        <Root
            open={open}
            defaultOpen={defaultOpen}
            disablePointerDismissal={alert || !dismissible}
            onOpenChange={(nextOpen, details) => {
                if (!nextOpen && !dismissible) {
                    details.cancel();
                    return;
                }

                onOpenChange?.(nextOpen, details);
            }}
        >
            {trigger && <DialogTrigger render={trigger} />}
            <DialogContent
                render={(props, state) => (
                    <DialogPopup {...props} open={state.open} onVisibilityChange={onVisibilityChange} />
                )}
                showCloseButton={showCloseButton}
                className={cn(
                    'flex min-h-0 max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden! p-0 sm:max-w-[calc(100dvw-2rem)]',
                    sizes[size]
                )}
            >
                <DialogHeader
                    className={cn(
                        standard ? 'shrink-0 p-4' : 'sr-only',
                        standard && hasBody && 'pb-0',
                        standard && showCloseButton && 'pr-12'
                    )}
                >
                    <DialogTitle>{title}</DialogTitle>
                    {description && <DialogDescription>{description}</DialogDescription>}
                </DialogHeader>
                {hasBody && (
                    <div data-slot="dialog-body" className={cn('min-h-0 flex-auto overflow-auto', standard && 'p-4')}>
                        {children}
                    </div>
                )}
                {footer != null && footer !== false && (
                    <DialogFooter className="m-0 mt-auto shrink-0">{footer}</DialogFooter>
                )}
            </DialogContent>
        </Root>
    );
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
    // The installed primitive owns this modal overlay.
    return (
        <DialogPrimitive.Backdrop
            data-slot="dialog-overlay"
            className={cn(
                'fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0',
                className
            )}
            {...props}
        />
    );
}

function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: DialogPrimitive.Popup.Props & { showCloseButton?: boolean }) {
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Popup
                data-slot="dialog-content"
                className={cn(
                    'fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:zoom-out-95',
                    className
                )}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <DialogPrimitive.Close
                        data-slot="dialog-close"
                        render={<Button variant="ghost" className="absolute top-2 right-2" size="icon-sm" />}
                    >
                        <XIcon />
                        <span className="sr-only">Close</span>
                    </DialogPrimitive.Close>
                )}
            </DialogPrimitive.Popup>
        </DialogPortal>
    );
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="dialog-header" className={cn('flex flex-col gap-2', className)} {...props} />;
}

function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn(
                '-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end',
                className
            )}
            {...props}
        />
    );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn('text-base leading-none font-medium', className)}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn(
                'text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
                className
            )}
            {...props}
        />
    );
}
