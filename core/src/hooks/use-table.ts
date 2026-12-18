import type { PublicProps } from '../lib/props.js';
import * as dataGrid from '../lib/data-grid/data-grid.js';

export { useTable } from '@tanstack/react-table';

export type { ColumnDef, CellContext, RowSelectionState, SortingState } from '@tanstack/react-table';

export const dataGridFeatures: Omit<dataGrid.DataGridFeatures, 'columnMeta'> & {
    columnMeta: PublicProps<dataGrid.DataGridFeatures['columnMeta']>;
} = dataGrid.dataGridFeatures;

export type DataGridFeatures = typeof dataGridFeatures;
