import type { ComponentPropsWithoutRef } from 'react';

import { logoPath } from './constants.js';

export function Logo({ size = 32, ...props }: ComponentPropsWithoutRef<'svg'> & { size?: number | string }) {
    return (
        <svg
            viewBox="0 0 256 256"
            width={size}
            height={size}
            fill="currentColor"
            role="img"
            aria-label="LongLink"
            {...props}
        >
            <path d={logoPath} />
        </svg>
    );
}
