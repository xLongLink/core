import type { ReactElement, ReactNode } from 'react';

import * as sheet from '../lib/sheet.js';

export function Sheet({
    trigger,
    title,
    description,
    side,
    open,
    defaultOpen,
    onOpenChange,
    children,
    footer
}: {
    trigger?: ReactElement;
    title: ReactNode;
    description?: ReactNode;
    side?: 'left' | 'right' | 'top' | 'bottom';
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    children: ReactNode;
    footer?: ReactNode;
}) {
    return (
        <sheet.Sheet open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
            {trigger && <sheet.SheetTrigger render={trigger} />}
            <sheet.SheetContent side={side}>
                <sheet.SheetHeader>
                    <sheet.SheetTitle>{title}</sheet.SheetTitle>
                    {description != null && <sheet.SheetDescription>{description}</sheet.SheetDescription>}
                </sheet.SheetHeader>
                <div className="min-h-0 flex-1 overflow-auto px-4 pb-4">{children}</div>
                {footer != null && <sheet.SheetFooter>{footer}</sheet.SheetFooter>}
            </sheet.SheetContent>
        </sheet.Sheet>
    );
}
