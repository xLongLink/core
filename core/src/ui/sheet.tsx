import type { ReactElement, ReactNode } from 'react';

import * as sheet from '../lib/sheet.js';
import { cn } from '../utils.js';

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
            <sheet.SheetContent side={side} className="gap-0">
                <sheet.SheetHeader>
                    <sheet.SheetTitle>{title}</sheet.SheetTitle>
                    {description != null && <sheet.SheetDescription>{description}</sheet.SheetDescription>}
                </sheet.SheetHeader>
                <div className={cn('min-h-10 flex-auto overflow-auto px-4', footer == null && 'pb-4')}>{children}</div>
                {footer != null && <sheet.SheetFooter>{footer}</sheet.SheetFooter>}
            </sheet.SheetContent>
        </sheet.Sheet>
    );
}
