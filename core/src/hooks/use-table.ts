import {
    type ReactTable,
    type RowData,
    type TableFeatures,
    type TableOptions,
    type TableState,
    useTable as useTanStackTable
} from '@tanstack/react-table';

import * as dataGrid from '../lib/data-grid/data-grid.js';
import type { PublicProps } from '../lib/props.js';

export type { ColumnDef, CellContext, RowSelectionState, SortingState } from '@tanstack/react-table';

export const dataGridFeatures: Omit<dataGrid.DataGridFeatures, 'columnMeta'> & {
    columnMeta: PublicProps<dataGrid.DataGridFeatures['columnMeta']>;
} = dataGrid.dataGridFeatures;

export type DataGridFeatures = typeof dataGridFeatures;

type GridOptions<Data extends RowData> = Omit<TableOptions<DataGridFeatures, Data>, 'features'> & {
    features?: undefined;
};

export function useTable<Data extends RowData, Selected = TableState<DataGridFeatures>>(
    options: GridOptions<Data>,
    selector?: (state: TableState<DataGridFeatures>) => Selected
): ReactTable<DataGridFeatures, Data, Selected>;
export function useTable<Features extends TableFeatures, Data extends RowData, Selected = TableState<Features>>(
    options: TableOptions<Features, Data>,
    selector?: (state: TableState<Features>) => Selected
): ReactTable<Features, Data, Selected>;
export function useTable<Features extends TableFeatures, Data extends RowData, Selected>(
    options: GridOptions<Data> | TableOptions<Features, Data>,
    selector?: ((state: TableState<Features>) => Selected) | ((state: TableState<DataGridFeatures>) => Selected)
): unknown {
    const resolved = options.features ? options : { ...options, features: dataGridFeatures };
    return useTanStackTable(
        resolved as TableOptions<Features, Data>,
        selector as (state: TableState<Features>) => Selected
    );
}
