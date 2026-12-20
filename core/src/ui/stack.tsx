import type { PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';
import { spacing } from '../lib/spacing.js';
import { createElement, type HTMLAttributes, type ReactElement } from 'react';

type StackProps = PublicProps<HTMLAttributes<HTMLElement>> & {
    as?: 'div' | 'main' | 'section' | 'aside' | 'figure' | 'footer';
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
    return createElement(
        Component,
        {
            'data-slot': 'stack',
            ...props,
            className: cn(
                'flex min-h-0 min-w-0 gap-3',
                direction === 'horizontal' ? 'flex-row' : 'flex-col',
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
}
