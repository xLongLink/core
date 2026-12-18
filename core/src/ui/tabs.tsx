import { Spinner } from '../lib/spinner.js';
import { useUrlSelection } from '../hooks/use-url-state.js';
import { Suspense, useCallback, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../utils.js';
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';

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
    ComponentProps<typeof TabsRoot>,
    | 'children'
    | 'className'
    | 'style'
    | 'dangerouslySetInnerHTML'
    | 'render'
    | 'value'
    | 'defaultValue'
    | 'onValueChange'
    | 'orientation'
> &
    Pick<ComponentProps<typeof TabsList>, 'variant'> & {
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
        <TabsRoot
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
            <TabsList variant={variant} aria-label={props['aria-label']}>
                {items.map((item) => (
                    <TabsTrigger
                        key={item.value}
                        value={item.value}
                        disabled={item.disabled}
                        className="not-disabled:not-data-disabled:cursor-pointer"
                    >
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {items.map((item) => (
                <TabsContent key={item.value} value={item.value} keepMounted={item.keepMounted}>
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
                </TabsContent>
            ))}
        </TabsRoot>
    );
}

function TabsRoot({ className, orientation = 'horizontal', ...props }: TabsPrimitive.Root.Props) {
    return (
        <TabsPrimitive.Root
            data-slot="tabs"
            orientation={orientation}
            data-orientation={orientation}
            className={cn('group/tabs flex gap-2 data-[orientation=horizontal]:flex-col', className)}
            {...props}
        />
    );
}

const tabsListVariants = cva(
    'group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-8 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none',
    {
        variants: { variant: { default: 'bg-muted', line: 'gap-1 bg-transparent' } },
        defaultVariants: { variant: 'default' }
    }
);

function TabsList({
    className,
    variant = 'default',
    ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
    return (
        <TabsPrimitive.List
            data-slot="tabs-list"
            data-variant={variant}
            className={cn(tabsListVariants({ variant }), className)}
            {...props}
        />
    );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
    return (
        <TabsPrimitive.Tab
            data-slot="tabs-trigger"
            className={cn(
                "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-colors group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
                'data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground',
                'after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
                className
            )}
            {...props}
        />
    );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
    return <TabsPrimitive.Panel data-slot="tabs-content" className={cn('flex-1 outline-none', className)} {...props} />;
}
