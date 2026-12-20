import { controlProps, type PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';
import { spacing } from '../lib/spacing.js';
import type { CSSProperties, ComponentPropsWithoutRef } from 'react';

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
    /** Number of equal-width columns. */
    columns?: GridColumns;
    gap?: number;
    padding?: number;
    paddingInline?: number;
    paddingBlock?: number;
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'stretch';
}) {
    const tracks = typeof columns === 'number' ? { md: columns } : columns;

    // Preserve numeric layouts' mobile breakpoint while explicit counts use the theme breakpoints.
    return (
        <div
            data-slot="grid"
            {...controlProps(props)}
            className={cn(
                'grid min-w-0 grid-cols-[repeat(var(--grid-count),minmax(0,1fr))] gap-3',
                typeof columns === 'object'
                    ? '[--grid-count:var(--grid-base)] sm:[--grid-count:var(--grid-sm)] md:[--grid-count:var(--grid-md)] lg:[--grid-count:var(--grid-lg)] xl:[--grid-count:var(--grid-xl)]'
                    : '[--grid-count:1] [@media(width>768px)]:[--grid-count:var(--grid-md)]'
            )}
            style={
                {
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
}

/** Spans a View item across grid columns. */
export function GridItem({
    columns,
    ...props
}: PublicProps<ComponentPropsWithoutRef<'div'>> & {
    /** Number of columns to occupy, or full to span the entire grid. */
    columns?: number | 'full';
}) {
    return (
        <div
            data-slot="grid-item"
            {...controlProps(props)}
            className="grid h-full min-w-0 grid-cols-[minmax(0,1fr)]"
            style={{
                gridColumn:
                    columns === 'full' ? '1 / -1' : `span min(${Math.max(1, columns ?? 1)}, var(--grid-count, 1))`
            }}
        />
    );
}
