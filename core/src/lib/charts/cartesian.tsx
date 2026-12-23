import type { ReactNode } from 'react';
import * as recharts from 'recharts';

import { ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '../chart.js';
import { type PreparedSeries, prepareSeries } from './data.js';
import { ChartFrame } from './frame.js';
import type { CartesianChartProps } from './types.js';

export function CartesianChart<Row extends object>({
    chart: Chart,
    label,
    data,
    xKey,
    series,
    axes = false,
    padding,
    tooltip,
    legend,
    xTickFormatter,
    yTickFormatter,
    children,
    ...props
}: CartesianChartProps<Row> & {
    chart: typeof recharts.AreaChart | typeof recharts.LineChart | typeof recharts.BarChart;
    label: string;
    children: (series: readonly PreparedSeries<Row>[]) => ReactNode;
}) {
    const prepared = prepareSeries(data, xKey, series);
    const edge = padding ?? (axes ? 24 : 0);
    const inset = padding ?? (axes ? 12 : 0);

    return (
        <ChartFrame
            {...props}
            label={label}
            config={prepared.config}
            empty={!prepared.hasValues}
            error={prepared.error}
        >
            <Chart
                data={prepared.rows}
                accessibilityLayer
                margin={{ top: edge, right: edge, bottom: inset, left: inset }}
            >
                {axes && <recharts.CartesianGrid vertical={false} stroke="var(--border)" />}
                <recharts.XAxis
                    dataKey="category"
                    hide={!axes}
                    axisLine={false}
                    tickLine={false}
                    height="auto"
                    tickMargin={8}
                    minTickGap={24}
                    tick={{ fill: 'var(--muted-foreground)' }}
                    tickFormatter={xTickFormatter}
                />
                <recharts.YAxis
                    hide={!axes}
                    axisLine={false}
                    tickLine={false}
                    width="auto"
                    tick={{ fill: 'var(--muted-foreground)' }}
                    tickFormatter={yTickFormatter}
                />
                {children(prepared.series)}
                {tooltip && <ChartTooltip isAnimationActive={false} content={<ChartTooltipContent />} />}
                {legend && (
                    <ChartLegend
                        content={<ChartLegendContent nameKey="value" className="flex-wrap gap-x-4 gap-y-2" />}
                    />
                )}
            </Chart>
        </ChartFrame>
    );
}
