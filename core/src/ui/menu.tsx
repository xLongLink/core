import { Collapsible } from '@base-ui/react/collapsible';
import { ChevronDown } from 'lucide-react';
import type { IconName } from 'lucide-react/dynamic';
import { type ReactNode, useState } from 'react';

import { Button, buttonVariants } from '../lib/native-button.js';
import { spacing } from '../lib/spacing.js';
import { cn } from '../utils.js';
import { Icon } from './icon.js';

type Panel = { type?: never; value: string; label: string; icon?: IconName; content?: ReactNode };
type Entry =
    Panel | { type: 'submenu'; label: string; icon?: IconName; defaultOpen?: boolean; items: readonly Panel[] };
export type MenuItem = Entry | { type: 'group'; label: string; items: readonly Entry[] };

export function Menu({
    items,
    'aria-label': label = 'Navigation',
    value,
    onValueChange,
    gap
}: {
    items: readonly MenuItem[];
    'aria-label'?: string;
    gap?: number;
    value?: string;
    onValueChange?: (value: string) => void;
}) {
    const [selected, setSelected] = useState<string>();
    const entries = items.flatMap<Entry>((item) => (item.type === 'group' ? item.items : [item]));
    const panels = entries.flatMap<Panel>((item) => (item.type === 'submenu' ? item.items : [item]));
    const values = new Set(panels.map((panel) => panel.value));
    if (values.size !== panels.length || panels.some((panel) => !panel.value?.trim())) {
        throw new Error('Menu values must be unique and nonempty.');
    }
    const active = panels.find((panel) => panel.value === (value ?? selected)) ?? panels[0];

    function renderPanel(item: Panel) {
        return (
            <a
                className={cn(
                    buttonVariants({ variant: 'ghost' }),
                    'w-full justify-start text-start aria-[current=page]:bg-muted'
                )}
                href={`#${item.value}`}
                aria-current={item === active ? 'page' : undefined}
                key={item.value}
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
                    setSelected(item.value);
                    onValueChange?.(item.value);
                }}
            >
                {item.icon && <Icon icon={item.icon} size="sm" />}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </a>
        );
    }

    function renderEntry(entry: Entry) {
        if (entry.type !== 'submenu') return renderPanel(entry);
        return (
            <Collapsible.Root key={`submenu:${entry.label}`} defaultOpen={entry.defaultOpen}>
                <Collapsible.Trigger
                    type="button"
                    render={<Button variant="ghost" className="group/section w-full justify-start text-start" />}
                >
                    {entry.icon && <Icon icon={entry.icon} size="sm" />}
                    <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                    <ChevronDown
                        className="size-4 shrink-0 group-aria-expanded/section:rotate-180"
                        aria-hidden="true"
                    />
                </Collapsible.Trigger>
                <Collapsible.Panel
                    keepMounted
                    role="group"
                    aria-label={entry.label}
                    className="flex min-w-0 flex-col gap-0.5 ps-6"
                >
                    {entry.items.map(renderPanel)}
                </Collapsible.Panel>
            </Collapsible.Root>
        );
    }

    return (
        <div className="@container w-full min-w-0">
            <div
                className="grid min-w-0 grid-cols-1 items-start gap-3 @3xl:grid-cols-[260px_minmax(0,1fr)]"
                style={{ gap: spacing(gap) }}
            >
                <nav className="flex min-w-0 flex-col gap-0.5 pb-2 font-sans @3xl:pe-4" aria-label={label}>
                    {items.map((item) =>
                        item.type === 'group' ? (
                            <div
                                role="group"
                                aria-label={item.label}
                                className="flex min-w-0 flex-col gap-0.5 pb-1"
                                key={`group:${item.label}`}
                            >
                                <div className="truncate pb-1 pe-2 text-xs font-medium text-muted-foreground">
                                    {item.label}
                                </div>
                                {item.items.map(renderEntry)}
                            </div>
                        ) : (
                            renderEntry(item)
                        )
                    )}
                </nav>
                <div className="flex min-w-0 flex-col">{active?.content}</div>
            </div>
        </div>
    );
}
