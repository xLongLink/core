import { controlProps, type PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';
import type { ComponentPropsWithoutRef } from 'react';

const headings = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const;
type HeadingLevel = keyof typeof headings;

const headingClasses = {
    1: 'text-4xl',
    2: 'text-3xl',
    3: 'text-2xl',
    4: 'text-xl',
    5: 'text-lg',
    6: 'text-base'
} as const;

interface HeadingProps extends Omit<PublicProps<ComponentPropsWithoutRef<'h2'>>, 'color'> {
    level?: HeadingLevel;
    size?: HeadingLevel;
    align?: 'start' | 'center' | 'end';
    trim?: boolean;
}

/** Preserves native heading semantics independently of optional typography sizing. */
export function Heading({ level = 2, size = level, align, trim, ...props }: HeadingProps) {
    const Component = headings[level];

    return (
        <Component
            data-slot="heading"
            {...controlProps(props)}
            className={cn(
                'font-semibold tracking-tight',
                headingClasses[size],
                trim && '[text-box-trim:trim-both] [text-box-edge:cap_alphabetic]',
                align && { start: 'text-start', center: 'text-center', end: 'text-end' }[align]
            )}
        />
    );
}
