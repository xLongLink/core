import type { ComponentProps } from 'react';

import { cn } from '../../utils.js';
import { type ChartConfig, ChartContainer } from '../chart.js';
import { controlProps } from '../props.js';
import type { ChartOptions } from './types.js';

/** Keeps chart sizing, accessible naming, and unavailable data local to the chart region. */
export function ChartFrame({
    config,
    label,
    empty,
    error,
    polarLabels,
    children,
    ...props
}: Omit<ChartOptions, 'legend' | 'tooltip'> & {
    config: ChartConfig;
    label: string;
    empty?: boolean;
    error?: string;
    polarLabels?: boolean;
    children: ComponentProps<typeof ChartContainer>['children'];
}) {
    return (
        <div
            role="group"
            aria-label={label}
            {...controlProps(props)}
            data-slot="chart-root"
            className={cn('h-full min-w-0 w-full', polarLabels && 'overflow-x-auto')}
        >
            {error || empty ? (
                <div
                    role={error ? 'alert' : 'status'}
                    className="flex h-full items-center justify-center text-sm text-muted-foreground"
                >
                    {error ?? 'No data'}
                </div>
            ) : (
                <ChartContainer
                    config={config}
                    className={cn(
                        'h-full min-w-0 w-full aspect-auto',
                        polarLabels && 'min-w-24 px-7 py-5 [&_.recharts-surface]:overflow-visible'
                    )}
                >
                    {children}
                </ChartContainer>
            )}
        </div>
    );
}
