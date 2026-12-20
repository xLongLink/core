import { controlProps, type PublicProps } from '../lib/props.js';
import * as filters from '../lib/filters/filters.js';

export type { FilterQuery, FilterNode, FilterChangeDetails } from '../lib/filters/filters-types.js';
export { createFilterQuery, flattenFilterConditions, isFilterQueryEmpty } from '../lib/filters/filters-query.js';
export function Filters<Value = unknown, Option = unknown>(props: PublicProps<filters.FiltersProps<Value, Option>>) {
    return <filters.Filters {...controlProps(props)} />;
}
