import * as recharts from 'recharts';

import { ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '../lib/chart.js';
import * as data from '../lib/charts/data.js';
import { ChartFrame } from '../lib/charts/frame.js';
import type { ChartKey, ChartOptions, ChartSeries } from '../lib/charts/types.js';

/** Compares numeric series across named categories on shared polar axes. */
export function RadarChart<Row extends object>({
    data: rows,
    categoryKey,
    series,
    axes = false,
    legend = false,
    tooltip = false,
    ...props
}: ChartOptions & {
    data: readonly Row[];
    categoryKey: ChartKey<Row>;
    series: readonly ChartSeries<Row>[];
    axes?: boolean;
}) {
    const prepared = data.prepareSeries(rows, categoryKey, series);

    return (
        <ChartFrame
            {...props}
            label="Radar chart"
            polarLabels={axes}
            config={prepared.config}
            empty={!prepared.hasValues}
            error={prepared.error}
        >
            <recharts.RadarChart data={prepared.rows} accessibilityLayer outerRadius={axes ? '100%' : '75%'}>
                {axes && <recharts.PolarGrid />}
                <recharts.PolarAngleAxis dataKey="category" tick={axes} axisLine={axes} />
                <recharts.PolarRadiusAxis axisLine={false} tick={false} />
                {prepared.series.map((item) => (
                    <recharts.Radar
                        key={item.key}
                        dataKey={item.id}
                        name={item.id}
                        stroke={item.color}
                        fill={item.color}
                        fillOpacity={0.15}
                        activeDot={tooltip}
                        isAnimationActive={false}
                    />
                ))}
                {tooltip && <ChartTooltip isAnimationActive={false} content={<ChartTooltipContent />} />}
                {legend && (
                    <ChartLegend
                        content={<ChartLegendContent nameKey="value" className="flex-wrap gap-x-4 gap-y-2" />}
                    />
                )}
            </recharts.RadarChart>
        </ChartFrame>
    );
}
