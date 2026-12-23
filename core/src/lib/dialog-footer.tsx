import type { ReactNode } from 'react';

import { cn } from '../utils.js';
import { actionGroupClasses } from './native-button.js';

export function DialogFooter({ children, className }: { children: ReactNode; className: string }) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn(
                actionGroupClasses,
                'flex-col-reverse flex-nowrap rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:flex-wrap-reverse sm:justify-end',
                className
            )}
        >
            {children}
        </div>
    );
}
