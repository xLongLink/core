import type { IconName } from 'lucide-react/dynamic';
import type { ComponentProps, ComponentType, ReactElement, ReactNode } from 'react';

import * as menu from '../lib/dropdown-menu.js';
import { Anchor } from '../lib/navigation.js';
import { Button } from './button.js';
import { Icon } from './icon.js';

type Choice = { label: string; icon?: IconName | ReactElement; disabled?: boolean };
type Row = Choice & { content?: ReactNode; 'aria-current'?: ComponentProps<'a'>['aria-current'] };

export type DropdownItem = { id?: string } & (
    | (Row & {
          type?: never;
          onClick: () => void;
          variant?: 'default' | 'destructive';
          shortcut?: string;
          closeOnClick?: boolean;
          'aria-busy'?: boolean;
      })
    | (Row & { type: 'link'; href: string; isExternalLink?: boolean })
    | { type: 'content'; content: ReactNode }
    | (Choice & { type: 'checkbox'; checked: boolean; onCheckedChange: (checked: boolean) => void })
    | (Choice & { type: 'submenu'; items: readonly DropdownItem[] })
    | {
          type: 'radio';
          label: string;
          value: string;
          onValueChange: (value: string) => void;
          options: readonly (Choice & { value: string })[];
      }
    | { type: 'group'; label: string; items: readonly DropdownItem[] }
    | { type: 'separator' }
);

type DropdownProps = {
    trigger: string | ReactElement;
    items: readonly DropdownItem[];
    align?: 'start' | 'center' | 'end';
    side?: 'top' | 'bottom' | 'left' | 'right';
    'aria-label'?: string;
    link?: ComponentType<Omit<ComponentProps<'a'>, 'href'> & { to: string }>;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};

function ChoiceLabel({ icon, label, content }: Row) {
    return (
        <>
            {typeof icon === 'string' ? <Icon icon={icon} size="sm" aria-hidden="true" /> : icon}
            {content ?? label}
        </>
    );
}

function Items({ items, link: Link }: Pick<DropdownProps, 'items' | 'link'>) {
    return items.map((item, index) => {
        const key = item.id ?? `${item.type ?? 'action'}:${'label' in item ? item.label : index}`;
        switch (item.type) {
            case 'content':
                return (
                    <div key={key} className="px-1.5 py-1">
                        {item.content}
                    </div>
                );
            case 'link': {
                const target = item.isExternalLink ? '_blank' : undefined;
                const rel = item.isExternalLink ? 'noopener noreferrer' : undefined;
                return (
                    <menu.DropdownMenuItem
                        key={key}
                        label={item.label}
                        disabled={item.disabled}
                        aria-current={item['aria-current']}
                        render={
                            item.disabled ? (
                                <a />
                            ) : Link ? (
                                <Link to={item.href} target={target} rel={rel} />
                            ) : (
                                <Anchor
                                    href={item.href}
                                    target={target}
                                    rel={rel}
                                    isExternalLink={item.isExternalLink}
                                />
                            )
                        }
                    >
                        <ChoiceLabel {...item} />
                        {item.isExternalLink && (
                            <span className="ms-auto">
                                <Icon icon="external-link" size="sm" aria-hidden="true" />
                            </span>
                        )}
                    </menu.DropdownMenuItem>
                );
            }
            case 'separator': {
                return <menu.DropdownMenuSeparator key={key} />;
            }
            case 'group': {
                return (
                    <menu.DropdownMenuGroup key={key} aria-label={item.label}>
                        <menu.DropdownMenuLabel>{item.label}</menu.DropdownMenuLabel>
                        <Items items={item.items} link={Link} />
                    </menu.DropdownMenuGroup>
                );
            }
            case 'submenu': {
                return (
                    <menu.DropdownMenuSub key={key}>
                        <menu.DropdownMenuSubTrigger disabled={item.disabled} label={item.label}>
                            <ChoiceLabel {...item} />
                        </menu.DropdownMenuSubTrigger>
                        <menu.DropdownMenuSubContent>
                            <Items items={item.items} link={Link} />
                        </menu.DropdownMenuSubContent>
                    </menu.DropdownMenuSub>
                );
            }
            case 'checkbox': {
                return (
                    <menu.DropdownMenuCheckboxItem
                        key={key}
                        label={item.label}
                        disabled={item.disabled}
                        checked={item.checked}
                        onCheckedChange={item.onCheckedChange}
                        closeOnClick={false}
                    >
                        <ChoiceLabel {...item} />
                    </menu.DropdownMenuCheckboxItem>
                );
            }
            case 'radio': {
                return (
                    <menu.DropdownMenuRadioGroup
                        key={key}
                        aria-label={item.label}
                        value={item.value}
                        onValueChange={item.onValueChange}
                    >
                        {item.options.map((option) => (
                            <menu.DropdownMenuRadioItem
                                key={option.value}
                                value={option.value}
                                label={option.label}
                                disabled={option.disabled}
                            >
                                <ChoiceLabel {...option} />
                            </menu.DropdownMenuRadioItem>
                        ))}
                    </menu.DropdownMenuRadioGroup>
                );
            }
            case undefined: {
                return (
                    <menu.DropdownMenuItem
                        key={key}
                        label={item.label}
                        disabled={item.disabled}
                        variant={item.variant}
                        aria-current={item['aria-current']}
                        aria-busy={item['aria-busy']}
                        closeOnClick={item.closeOnClick}
                        onClick={item.onClick}
                    >
                        <ChoiceLabel {...item} />
                        {item.shortcut && (
                            <menu.DropdownMenuShortcut aria-hidden="true">{item.shortcut}</menu.DropdownMenuShortcut>
                        )}
                    </menu.DropdownMenuItem>
                );
            }
            default: {
                throw new Error('Unknown Dropdown item type.');
            }
        }
    });
}

/** Opens a menu of actions and settings from a label or custom button. */
export function Dropdown({
    trigger,
    items,
    align,
    side,
    link,
    'aria-label': label,
    open,
    defaultOpen,
    onOpenChange
}: DropdownProps) {
    return (
        <menu.DropdownMenu open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
            <menu.DropdownMenuTrigger
                disabled={items.length === 0}
                render={typeof trigger === 'string' ? <Button type="button">{trigger}</Button> : trigger}
            />
            <menu.DropdownMenuContent
                aria-label={label}
                side={side}
                align={align}
                className="w-max max-w-(--available-width)"
            >
                <Items items={items} link={link} />
            </menu.DropdownMenuContent>
        </menu.DropdownMenu>
    );
}
