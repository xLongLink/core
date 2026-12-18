import * as tabs from '../../ui/tabs.js';
import { Spinner } from '../../ui/spinner.js';
import { useUrlSelection } from '../lib/hooks/use-url-state.js';
import { Suspense, useCallback, useState, type ComponentProps, type ReactNode } from 'react';

type TabItem = { value: string; label: ReactNode; content?: ReactNode; disabled?: boolean; keepMounted?: boolean };

/** Builds a native tab list and matching panels from typed items. */
export function Tabs({
    items,
    defaultValue,
    value,
    id,
    variant,
    onValueChange,
    ...props
}: Omit<
    ComponentProps<typeof tabs.Tabs>,
    'children' | 'className' | 'style' | 'value' | 'defaultValue' | 'onValueChange' | 'orientation'
> &
    Pick<ComponentProps<typeof tabs.TabsList>, 'variant'> & {
        items: readonly TabItem[];
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
    }) {
    const fallback =
        items.find((item) => item.value === defaultValue && !item.disabled)?.value ??
        items.find((item) => !item.disabled)?.value;
    const [localValue, setLocalValue] = useState(fallback);
    const resolve = useCallback(
        (selection: string | null | undefined) =>
            items.find((item) => item.value === selection && !item.disabled)?.value ?? fallback,
        [items, fallback]
    );
    const restore = useCallback(
        (raw: string | null, previousId?: string) => {
            if (previousId !== id && raw === null) return;
            const selected = resolve(raw);
            if (selected !== undefined && selected !== value) onValueChange?.(selected);
        },
        [id, resolve, value, onValueChange]
    );
    const navigation = useUrlSelection(id, value === undefined ? undefined : restore);

    return (
        <tabs.Tabs
            {...props}
            id={id}
            orientation="horizontal"
            value={value ?? resolve(navigation ? navigation.raw : localValue) ?? null}
            onValueChange={(value) => {
                if (typeof value !== 'string' || value.length === 0 || value.length > 256) return;
                if (navigation) navigation.select(value === fallback ? null : value);
                else setLocalValue(value);
                onValueChange?.(value);
            }}
            className={undefined}
            style={undefined}
        >
            <tabs.TabsList variant={variant} aria-label={props['aria-label']}>
                {items.map((item) => (
                    <tabs.TabsTrigger
                        key={item.value}
                        value={item.value}
                        disabled={item.disabled}
                        className="not-disabled:not-data-disabled:cursor-pointer"
                    >
                        {item.label}
                    </tabs.TabsTrigger>
                ))}
            </tabs.TabsList>
            {items.map((item) => (
                <tabs.TabsContent key={item.value} value={item.value} keepMounted={item.keepMounted}>
                    <Suspense
                        fallback={
                            <div className="grid min-h-24 place-items-center">
                                <Spinner
                                    role="status"
                                    aria-label="Loading tab content"
                                    className="motion-reduce:animate-none"
                                />
                            </div>
                        }
                    >
                        {item.content}
                    </Suspense>
                </tabs.TabsContent>
            ))}
        </tabs.Tabs>
    );
}
