import { filterFn_includesString, type TableFeatures } from '@tanstack/react-table';
import { type ReactNode, useEffect, useMemo, useState } from 'react';

import { type ColumnDef, type RowSelectionState, useTable } from '../hooks/use-table.js';
import * as gridHeader from '../lib/data-grid/data-grid-column-header.js';
import * as gridPagination from '../lib/data-grid/data-grid-pagination.js';
import * as gridScroll from '../lib/data-grid/data-grid-scroll-area.js';
import * as gridTable from '../lib/data-grid/data-grid-table.js';
import * as dataGrid from '../lib/data-grid/data-grid.js';
import { controlProps, type PublicComponent, publicComponent, type PublicProps } from '../lib/props.js';
import { Frame } from './frame.js';
import { Input } from './input.js';
import { Stack } from './stack.js';

export type { DataGridTableInstance } from '../lib/data-grid/data-grid.js';
export type DataGridColumn<Data extends object> = {
    key: string;
    label?: string;
    accessor?: (row: Data) => unknown;
    render?: (value: unknown, row: Data) => ReactNode;
    sortable?: boolean;
    searchable?: boolean;
    width?: number;
    align?: 'start' | 'center' | 'end';
};

type RowsProps<Data extends object> = {
    table?: never;
    data: Data[];
    columns?: readonly DataGridColumn<Data>[];
    rowKey?: Extract<keyof Data, string>;
    searchable?: boolean;
    sortable?: boolean;
    pageSize?: number;
    selectable?: boolean | 'single' | 'multiple';
    onSelectionChange?: (rows: Data[]) => void;
    onRowClick?: (row: Data) => void;
    isLoading?: boolean;
    emptyMessage?: ReactNode;
};

export type DataGridProps<Features extends TableFeatures, Data extends object> =
    | RowsProps<Data>
    | (PublicProps<dataGrid.DataGridProps<Features, Data>> & {
          table: NonNullable<dataGrid.DataGridProps<Features, Data>['table']>;
          data?: never;
          columns?: never;
      });
export type DataGridColumnMeta<Data> = PublicProps<dataGrid.DataGridColumnMeta<Data>>;

/** Renders local rows or a caller-owned table with optional custom composition. */
export function DataGrid<Features extends TableFeatures, Data extends object>(props: DataGridProps<Features, Data>) {
    if (props.table && props.data !== undefined) throw new Error('Provide either data or table to DataGrid.');
    if (props.data !== undefined) {
        if (!Array.isArray(props.data)) throw new Error('DataGrid data must be an array of records.');
        return <RowsGrid {...props} />;
    }
    if (!props.table) throw new Error('DataGrid requires data or table.');
    return (
        <dataGrid.DataGrid {...controlProps(props)}>
            {props.children === undefined ? <GridBody /> : props.children}
        </dataGrid.DataGrid>
    );
}

function GridBody({ pageSize }: { pageSize?: number }) {
    const sizes = [5, 10, 25, 50, 100];
    if (pageSize && !sizes.includes(pageSize)) sizes.push(pageSize);
    return (
        <Frame variant="ghost" padding="none" footer={<DataGridPagination sizes={sizes.sort((a, b) => a - b)} />}>
            <DataGridScrollArea orientation="horizontal">
                <gridTable.DataGridTable />
            </DataGridScrollArea>
        </Frame>
    );
}

function RowsGrid<Data extends object>({
    data,
    columns,
    rowKey,
    searchable,
    sortable = false,
    pageSize = 10,
    selectable,
    onSelectionChange,
    onRowClick,
    isLoading,
    emptyMessage
}: RowsProps<Data>) {
    const [selection, setSelection] = useState<RowSelectionState>({});
    const [search, setSearch] = useState('');
    const definitions = useMemo(() => {
        const fields: readonly DataGridColumn<Data>[] = columns ?? Object.keys(data[0] ?? {}).map((key) => ({ key }));
        const keys = new Set<string>();
        const result: ColumnDef<dataGrid.DataGridFeatures, Data>[] = fields.map((field) => {
            const { key, render, align, width } = field;
            if (!key || keys.has(key)) throw new Error('DataGrid columns require unique, nonempty keys.');
            keys.add(key);
            const label =
                field.label ??
                key
                    .replaceAll(/([a-z])([A-Z])/g, '$1 $2')
                    .replaceAll(/[_-]+/g, ' ')
                    .replace(/^./, (c) => c.toUpperCase());
            const canSort = field.sortable ?? sortable;
            const alignment = align === 'end' ? 'text-end' : align === 'center' ? 'text-center' : 'text-start';
            return {
                id: `field:${key}`,
                accessorFn: field.accessor ?? ((row) => row[key as keyof Data]),
                header: canSort ? ({ column }) => <DataGridColumnHeader column={column} title={label} /> : label,
                enableSorting: canSort,
                enableGlobalFilter: field.searchable ?? true,
                ...(width !== undefined && { size: width }),
                meta: { headerClassName: alignment, cellClassName: alignment },
                cell: ({ getValue, row }) => {
                    const value = getValue();
                    // eslint-disable-next-line @typescript-eslint/no-base-to-string -- Custom objects can supply toString or a field renderer.
                    if (!render) return value == null ? '' : String(value);
                    const content = render(value, row.original);
                    if (!onRowClick) return content;
                    return (
                        <div
                            onClick={(event) => {
                                if (
                                    event.target instanceof Element &&
                                    event.target.closest(
                                        'a,button,input,select,textarea,[role="button"],[role="checkbox"]'
                                    )
                                )
                                    event.stopPropagation();
                            }}
                        >
                            {content}
                        </div>
                    );
                }
            };
        });
        if (selectable)
            result.unshift({
                id: '__selection',
                header: selectable === 'single' ? () => null : () => <DataGridTableRowSelectAll />,
                cell: ({ row }) => <gridTable.DataGridTableRowSelect row={row} />,
                size: 44,
                enableSorting: false,
                enableGlobalFilter: false
            });
        return result;
    }, [columns, data, selectable, sortable, onRowClick]);

    if (!Number.isSafeInteger(pageSize) || pageSize < 1)
        throw new Error('DataGrid pageSize must be a positive integer.');
    const ids = useMemo(() => {
        if (!rowKey && !selectable) return;
        const key = rowKey ?? 'id';
        const values = data.map((row) => {
            const value = row[key as keyof Data];
            if (typeof value !== 'string' && typeof value !== 'number')
                throw new Error(`DataGrid requires a string or numeric ${key} for each row.`);
            return `row:${value}`;
        });
        if (new Set(values).size !== values.length) throw new Error(`DataGrid requires unique ${key} values.`);
        return values;
    }, [data, rowKey, selectable]);
    useEffect(() => {
        const selectedCount = Object.keys(selection).length;
        if (isLoading || !ids || !selectedCount) return;
        const remaining = ids.filter((id) => selection[id]);
        if (remaining.length === selectedCount) return;
        setSelection(Object.fromEntries(remaining.map((id) => [id, true])));
        onSelectionChange?.(data.filter((_, index) => selection[ids[index]]));
    }, [data, ids, isLoading, onSelectionChange, selection]);

    const table = useTable({
        features: dataGrid.dataGridFeatures,
        data,
        columns: definitions,
        getRowId: ids ? (_, index) => ids[index] : undefined,
        globalFilterFn: filterFn_includesString,
        getColumnCanGlobalFilter: () => true,
        enableRowSelection: Boolean(selectable),
        enableMultiRowSelection: selectable !== 'single',
        initialState: { pagination: { pageIndex: 0, pageSize } },
        state: { rowSelection: selection, globalFilter: searchable ? search.trim() : '' },
        onRowSelectionChange: (update) => {
            const next = typeof update === 'function' ? update(selection) : update;
            setSelection(next);
            if (ids) onSelectionChange?.(data.filter((_, index) => next[ids[index]]));
        }
    });
    const { setPageSize } = table;
    useEffect(() => {
        setPageSize(pageSize);
    }, [pageSize, setPageSize]);

    return (
        <Stack>
            {searchable && (
                <Input
                    type="search"
                    aria-label="Search rows"
                    placeholder="Search"
                    value={search}
                    onChange={(value) => {
                        setSearch(value);
                        table.setPageIndex(0);
                    }}
                />
            )}
            <dataGrid.DataGrid
                table={table}
                onRowClick={onRowClick}
                isLoading={isLoading}
                emptyMessage={emptyMessage}
                tableLayout={{ width: columns?.some((field) => field.width !== undefined) ? 'fixed' : 'auto' }}
            >
                <GridBody pageSize={pageSize} />
            </dataGrid.DataGrid>
        </Stack>
    );
}

export const DataGridContainer: PublicComponent<typeof dataGrid.DataGridContainer> = publicComponent(
    dataGrid.DataGridContainer
);
export { DataGridTable, DataGridTableRowSelect } from '../lib/data-grid/data-grid-table.js';
export const DataGridTableRowSelectAll: PublicComponent<typeof gridTable.DataGridTableRowSelectAll> = publicComponent(
    gridTable.DataGridTableRowSelectAll
);

export function DataGridColumnHeader<Data extends object, Value>(
    props: PublicProps<Parameters<typeof gridHeader.DataGridColumnHeader<Data, Value>>[0]>
) {
    return <gridHeader.DataGridColumnHeader {...controlProps(props)} />;
}

export const DataGridPagination: PublicComponent<typeof gridPagination.DataGridPagination> = publicComponent(
    gridPagination.DataGridPagination
);
export const DataGridScrollArea: PublicComponent<typeof gridScroll.DataGridScrollArea> = publicComponent(
    gridScroll.DataGridScrollArea
);
