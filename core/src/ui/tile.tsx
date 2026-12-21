import type { ComponentProps, ReactNode } from 'react';

import { Anchor } from '../lib/navigation.js';
import { Skeleton } from '../lib/skeleton.js';
import { cn } from '../utils.js';
import { Icon } from './icon.js';

type TileProps =
    | { loading: true }
    | ({
          loading?: boolean;
          icon: ComponentProps<typeof Icon>['icon'];
          variant?: 'default' | 'outline';
          title?: string;
          children?: ReactNode;
      } & ({ label: string; 'aria-label'?: never } | { label?: never; 'aria-label': string }) &
          ({ href: string; onClick?: never } | { href?: never; onClick: () => void }));

const layout = 'flex w-24 max-w-full flex-col items-center gap-2';
const face = 'aspect-square w-full rounded-xl';

export function Tile(props: TileProps) {
    if (props.loading) {
        return (
            <div className={layout} aria-hidden="true">
                <Skeleton className={face} />
                <Skeleton className="h-6 w-5/6" />
            </div>
        );
    }

    const { icon, variant, label, href, onClick, children } = props;
    if (!(label ?? props['aria-label'])?.trim()) throw new Error('Tile requires a label or aria-label.');
    if ((href !== undefined) === (onClick !== undefined)) throw new Error('Tile requires either href or onClick.');

    const control = {
        'aria-label': props['aria-label'],
        title: props.title,
        className: cn(
            layout,
            'group/tile cursor-pointer rounded-xl text-center text-foreground no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card'
        )
    };
    const content = (
        <>
            <span
                className={cn(
                    face,
                    'flex items-center justify-center border border-border transition-colors group-hover/tile:bg-accent group-hover/tile:text-accent-foreground',
                    variant === 'outline'
                        ? 'border-dashed text-muted-foreground [&>svg]:size-7'
                        : 'bg-muted [&>svg]:size-10'
                )}
            >
                <Icon icon={icon} strokeWidth={1.5} />
            </span>
            {label && <span className="w-full text-lg leading-6 wrap-anywhere">{label}</span>}
            {children}
        </>
    );

    return href !== undefined ? (
        <Anchor {...control} href={href}>
            {content}
        </Anchor>
    ) : (
        <button {...control} type="button" onClick={onClick}>
            {content}
        </button>
    );
}
