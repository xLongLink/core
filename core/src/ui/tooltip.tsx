import type { ReactElement, ReactNode } from 'react';

import { Tooltip as Root, TooltipContent, TooltipTrigger } from '../lib/tooltip.js';

export { TooltipProvider } from '../lib/tooltip.js';

export function Tooltip({
    children,
    label,
    side
}: {
    children: ReactElement;
    label: ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
}) {
    return (
        <Root>
            <TooltipTrigger render={children} />
            <TooltipContent side={side}>{label}</TooltipContent>
        </Root>
    );
}
