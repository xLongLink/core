import { createElement, type HTMLAttributes, type ReactElement } from 'react';

import type { PublicProps } from '../lib/props.js';
import { spacing } from '../lib/spacing.js';
import { cn } from '../utils.js';

const widths = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full'
};

type StackProps = PublicProps<HTMLAttributes<HTMLElement>> & {
    as?: 'div' | 'main' | 'section' | 'aside' | 'figure' | 'footer' | 'header' | 'nav' | 'ul' | 'dl';
    container?: keyof typeof widths | number;
    fill?: boolean;
    adaptive?: boolean;
    direction?: 'horizontal' | 'vertical';
    justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
    align?: 'start' | 'center' | 'end' | 'stretch';
    wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
    gap?: number;
    padding?: number;
    paddingInline?: number;
    paddingBlock?: number;
    background?: 'muted';
};

/** Arranges content with a three-step default gap and explicit layout controls. */
export function Stack({
    as: Component = 'div',
    container,
    fill = false,
    adaptive = false,
    direction = 'vertical',
    justify,
    align,
    wrap,
    gap,
    padding,
    paddingInline = padding,
    paddingBlock = padding,
    background,
    children,
    ...props
}: StackProps): ReactElement {
    const collapse = adaptive && direction === 'horizontal';
    const stack = createElement(
        Component,
        {
            'data-slot': 'stack',
            ...props,
            className: cn(
                'flex min-h-0 min-w-0 gap-3',
                fill && 'grow',
                direction === 'vertical' ? 'flex-col' : collapse ? 'flex-col @md:flex-row' : 'flex-row',
                container !== undefined && 'px-4 py-6 @2xl:px-6 @2xl:py-8 @5xl:py-12',
                justify &&
                    {
                        start: 'justify-start',
                        center: 'justify-center',
                        end: 'justify-end',
                        between: 'justify-between',
                        around: 'justify-around',
                        evenly: 'justify-evenly'
                    }[justify],
                align &&
                    { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' }[align],
                background === 'muted' && 'bg-muted'
            ),
            style: {
                gap: spacing(gap),
                paddingInline: spacing(paddingInline),
                paddingBlock: spacing(paddingBlock),
                flexWrap: wrap
            }
        },
        children
    );

    if (container === undefined && !collapse) return stack;

    return (
        <div
            className={cn(
                '@container w-full min-w-0',
                fill && 'flex grow flex-col',
                container !== undefined && 'mx-auto',
                typeof container === 'string' && widths[container]
            )}
            style={{ maxWidth: typeof container === 'number' ? container : undefined }}
        >
            {stack}
        </div>
    );
}
