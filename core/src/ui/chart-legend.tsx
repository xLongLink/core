import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { color } from '../lib/charts/data.js';
import type { ChartKey, ChartValueKey } from '../lib/charts/types.js';
import type { PublicProps } from '../lib/props.js';

/** Renders chart labels independently of chart layout using the same ordered theme colors. */
export function ChartLegend<Row extends object>({
    series,
    data,
    nameKey,
    valueKey,
    formatValue,
    orientation = 'horizontal',
    ...props
}: Omit<PublicProps<ComponentPropsWithoutRef<'ul'>>, 'children'> & { orientation?: 'horizontal' | 'vertical' } & (
        | {
              series: readonly { key: string; label?: string }[];
              data?: never;
              nameKey?: never;
              valueKey?: never;
              formatValue?: never;
          }
        | {
              series?: never;
              data: readonly Row[];
              nameKey: ChartKey<Row>;
              valueKey?: ChartValueKey<Row>;
              formatValue?: (value: number) => ReactNode;
          }
    )) {
    const labels = series ? series.map((item) => item.label ?? item.key) : data.map((row) => row?.[nameKey]);
    const values = !series && valueKey !== undefined ? data.map((row) => row?.[valueKey]) : undefined;

    if (
        labels.length === 0 ||
        labels.some((label) => typeof label !== 'string' && !(typeof label === 'number' && Number.isFinite(label))) ||
        values?.some((value) => typeof value !== 'number' || !Number.isFinite(value))
    ) {
        return null;
    }

    return (
        <ul
            {...props}
            data-slot="chart-legend"
            className={
                orientation === 'vertical'
                    ? 'flex w-full flex-col divide-y text-xs'
                    : 'flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs'
            }
            style={undefined}
        >
            {labels.map((label, index) => {
                const value = values?.[index];

                return (
                    <li
                        key={series?.[index].key ?? `${index}:${String(label)}`}
                        className={
                            orientation === 'vertical'
                                ? 'flex min-w-0 items-center gap-2 py-3 wrap-anywhere'
                                : 'flex max-w-full items-center gap-1.5 wrap-anywhere'
                        }
                    >
                        <span
                            aria-hidden="true"
                            className="size-2 shrink-0 rounded-xs"
                            style={{ backgroundColor: color(index) }}
                        />
                        {typeof value === 'number' ? (
                            <>
                                <span className="min-w-0 flex-1">{String(label)}</span>
                                <span className="max-w-full font-medium tabular-nums">
                                    {formatValue ? formatValue(value) : value}
                                </span>
                            </>
                        ) : (
                            String(label)
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
