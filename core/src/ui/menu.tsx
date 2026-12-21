import { Collapsible } from '@base-ui/react/collapsible';
import { ChevronDown } from 'lucide-react';
import type { IconName } from 'lucide-react/dynamic';
import { type ReactNode, useState } from 'react';

import { Button, buttonVariants } from '../lib/native-button.js';
import { spacing } from '../lib/spacing.js';
import { cn } from '../utils.js';
import { Icon } from './icon.js';

type MenuSection = {
    entries: readonly MenuEntry[];
    /** Hides the section heading; visible by default. */
    isHeaderHidden?: boolean;
    /** Section heading displayed in the navigation. */
    title: string;
};

type MenuItem = {
    /** Content mounted beside the navigation while this item is selected. */
    content?: ReactNode;
    /** Optional Lucide icon name displayed beside the label. */
    icon?: IconName;
    id?: string;
    label: string;
};

type MenuEntry =
    (MenuItem & { kind: 'item' }) | { kind: 'subsection'; label: string; icon?: IconName; items: readonly MenuItem[] };

/** Derives each item's navigation fragment from its label. */
function menuItemIds(items: MenuItem[]) {
    const used = new Set<string>();
    for (const { id } of items) {
        if (id === undefined) continue;
        if (!id.trim() || used.has(id)) throw new Error('Menu item IDs must be unique and nonempty.');
        used.add(id);
    }
    const ids = new Map<MenuItem, string>();
    for (const item of items) {
        if (item.id) {
            ids.set(item, item.id);
            continue;
        }
        const base =
            item.label
                .toLowerCase()
                .trim()
                .replaceAll(/[^a-z0-9]+/g, '-')
                .replaceAll(/^-|-$/g, '') || 'item';
        let id = base;
        let suffix = 1;
        while (used.has(id)) {
            suffix += 1;
            id = `${base}-${suffix}`;
        }
        used.add(id);
        ids.set(item, id);
    }
    return ids;
}

/** Renders section navigation beside content, or above it at View widths of 768px and below. */
export function Menu({
    sections,
    'aria-label': label = 'Navigation',
    value,
    onValueChange,
    gap
}: {
    /** Sections defining navigation and selected content. */
    sections: readonly MenuSection[];
    'aria-label'?: string;
    gap?: number;
    value?: string;
    onValueChange?: (value: string) => void;
}) {
    const [selected, setSelected] = useState<string>();

    // Resolve selectable items in navigation order.
    const items = sections.flatMap(({ entries }) =>
        entries.flatMap((entry) => (entry.kind === 'subsection' ? entry.items : [entry]))
    );

    // Preserve first-item fallback when no item matches the current fragment.
    const ids = menuItemIds(items);
    const activeItem = items.find((item) => ids.get(item) === (value ?? selected)) ?? items[0];

    /** Renders direct and nested items with the same navigation and selection behavior. */
    function renderItem(item: MenuItem) {
        const id = ids.get(item)!;

        // Preserve normal link semantics while routing ordinary clicks through the selection callback.
        return (
            <a
                className={cn(
                    buttonVariants({ variant: 'ghost' }),
                    'w-full justify-start text-start aria-[current=page]:bg-muted'
                )}
                href={`#${id}`}
                aria-current={item === activeItem ? 'page' : undefined}
                key={id}
                onClick={(event) => {
                    if (
                        event.defaultPrevented ||
                        event.button !== 0 ||
                        event.altKey ||
                        event.ctrlKey ||
                        event.metaKey ||
                        event.shiftKey
                    )
                        return;
                    event.preventDefault();
                    setSelected(id);
                    onValueChange?.(id);
                }}
            >
                {item.icon && <Icon icon={item.icon} size="sm" />}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </a>
        );
    }

    // CSS changes the rail's position without remounting its disclosures or the active content.
    return (
        <div
            className="grid min-w-0 grid-cols-[260px_minmax(0,1fr)] items-start gap-3 max-[768px]:grid-cols-[minmax(0,1fr)]"
            style={{ gap: spacing(gap) }}
        >
            <nav className="box-border min-w-0 bg-inherit ps-2 pe-6 pb-2 font-sans max-[768px]:pe-2" aria-label={label}>
                {sections.map(({ entries, title, isHeaderHidden }) => (
                    <div role="group" aria-label={title} className="-mx-2 pb-1" key={title}>
                        <div
                            className={cn(
                                'truncate pb-1 pe-2 text-xs font-medium text-muted-foreground',
                                isHeaderHidden && 'sr-only'
                            )}
                        >
                            {title}
                        </div>
                        <div className="flex min-w-0 flex-col gap-0.5">
                            {entries.map((entry) => {
                                if (entry.kind === 'subsection') {
                                    const { icon, label } = entry;

                                    return (
                                        <Collapsible.Root key={label}>
                                            <Collapsible.Trigger
                                                type="button"
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className="group/section w-full justify-start text-start"
                                                    />
                                                }
                                            >
                                                {icon && <Icon icon={icon} size="sm" />}
                                                <span className="min-w-0 flex-1 truncate">{label}</span>
                                                <ChevronDown
                                                    className="size-4 shrink-0 group-aria-expanded/section:rotate-180"
                                                    aria-hidden="true"
                                                />
                                            </Collapsible.Trigger>
                                            <Collapsible.Panel
                                                keepMounted
                                                role="group"
                                                aria-label={label}
                                                className="flex min-w-0 flex-col gap-0.5 ps-6"
                                            >
                                                {entry.items.map(renderItem)}
                                            </Collapsible.Panel>
                                        </Collapsible.Root>
                                    );
                                }

                                return renderItem(entry);
                            })}
                        </div>
                    </div>
                ))}
            </nav>
            <div className="flex min-w-0 flex-col">{activeItem?.content}</div>
        </div>
    );
}
