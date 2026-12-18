import type { PublicProps } from '../props.js';
import { useCallback, useRef, useState } from 'react';
import { useUrlSelection } from '../lib/hooks/use-url-state.js';
import * as filters from '../../reui/filters/filters.js';
import { parseFilterQuery, serializeFilterQuery } from '../lib/filter-url.js';
import { createFilterQuery, isFilterQueryEmpty } from '../../reui/filters/filters-query.js';
import type { FilterQuery, FilterChangeDetails } from '../../reui/filters/filters-types.js';

type FiltersProps<Value, Option> = Omit<PublicProps<filters.FiltersProps<Value, Option>>, 'onQueryChange'> & {
    id?: string;
    onQueryChange?: (
        query: FilterQuery<Value>,
        details: FilterChangeDetails<Value, Option> | { reason: 'restore'; rule: null; field: null }
    ) => void;
};

export function Filters<Value = unknown, Option = unknown>({
    id,
    query,
    defaultQuery,
    onQueryChange,
    ...props
}: FiltersProps<Value, Option>) {
    const [internal, setInternal] = useState(() => defaultQuery ?? createFilterQuery<Value>());
    const fallback = useRef(internal);
    const restore = useCallback(
        (raw: string | null, previousId?: string) => {
            if (previousId === undefined && raw === null) return;
            const restored = (parseFilterQuery(raw) as FilterQuery<Value> | null) ?? fallback.current;
            if (query === undefined) setInternal(restored);
            if (serializeFilterQuery(restored) !== serializeFilterQuery(query ?? internal)) {
                onQueryChange?.(restored, { reason: 'restore', rule: null, field: null });
            }
        },
        [query, internal, onQueryChange]
    );
    const navigation = useUrlSelection(id, restore);

    if (!id)
        return <filters.Filters {...props} query={query} defaultQuery={defaultQuery} onQueryChange={onQueryChange} />;

    return (
        <filters.Filters
            {...props}
            query={query ?? internal}
            onQueryChange={(next, details) => {
                if (query === undefined) setInternal(next);
                navigation?.select(isFilterQueryEmpty(next) ? null : serializeFilterQuery(next));
                onQueryChange?.(next, details);
            }}
        />
    );
}

export { createFilterQuery, flattenFilterConditions } from '../../reui/filters/filters-query.js';
