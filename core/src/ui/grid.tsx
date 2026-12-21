import type { ComponentPropsWithoutRef, CSSProperties } from 'react';

import { controlProps, type PublicProps } from '../lib/props.js';
import { spacing } from '../lib/spacing.js';
import { cn } from '../utils.js';

type GridColumns = number | { base?: number; sm?: number; md?: number; lg?: number; xl?: number };

/** Arranges equal-width columns with optional breakpoint-specific column counts. */
export function Grid({
    columns,
    gap,
    padding,
    paddingInline = padding,
    paddingBlock = padding,
    align,
    justify,
    children,
    ...props
}: PublicProps<ComponentPropsWithoutRef<'div'>> & {
    /** Maximum columns, or explicit counts by viewport breakpoint. */
    columns?: GridColumns;
    gap?: number;
    padding?: number;
    paddingInline?: number;
    paddingBlock?: number;
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'stretch';
}) {
    const tracks = typeof columns === 'object' ? columns : undefined;

    const grid = (
        <div
            data-slot="grid"
            {...controlProps(props)}
            className={cn(
                'grid min-w-0 grid-cols-[repeat(var(--grid-count),minmax(0,1fr))] gap-3 [&>[data-slot=item]]:grid [&>[data-slot=item]]:grid-cols-1',
                tracks
                    ? '[--grid-count:var(--grid-base)] sm:[--grid-count:var(--grid-sm)] md:[--grid-count:var(--grid-md)] lg:[--grid-count:var(--grid-lg)] xl:[--grid-count:var(--grid-xl)]'
                    : '[--grid-count:1] @lg:[--grid-count:min(2,var(--grid-max))] @3xl:[--grid-count:min(3,var(--grid-max))] @4xl:[--grid-count:var(--grid-max)]'
            )}
            style={
                {
                    '--grid-max': typeof columns === 'number' ? Math.max(1, Math.floor(columns)) : 1,
                    '--grid-base': Math.max(1, tracks?.base ?? 1),
                    '--grid-sm': tracks?.sm ? Math.max(1, tracks.sm) : 'var(--grid-base)',
                    '--grid-md': tracks?.md ? Math.max(1, tracks.md) : 'var(--grid-sm)',
                    '--grid-lg': tracks?.lg ? Math.max(1, tracks.lg) : 'var(--grid-md)',
                    '--grid-xl': tracks?.xl ? Math.max(1, tracks.xl) : 'var(--grid-lg)',
                    gap: spacing(gap),
                    paddingInline: spacing(paddingInline),
                    paddingBlock: spacing(paddingBlock),
                    alignItems: align,
                    justifyItems: justify
                } as CSSProperties
            }
        >
            {children}
        </div>
    );

    return typeof columns === 'number' ? <div className="@container w-full min-w-0">{grid}</div> : grid;
}
