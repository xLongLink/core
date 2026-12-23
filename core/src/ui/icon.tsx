import { createLucideIcon, TriangleExclamationPoint } from 'lucide-react';
import type { IconName } from 'lucide-react/dynamic';
import { type ComponentProps, useEffect, useState } from 'react';

import { IconTile } from '../lib/icon-tile.js';
import * as icons from '../lib/icons.js';
import { controlProps, type PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';

// A blank Lucide glyph retains the requested dimensions while an icon loads.
const emptyIcon = createLucideIcon({ size: 24, node: [] });

const iconSizes = { sm: 'size-4', md: 'size-5', lg: 'size-6', xl: 'size-7' };
const tileSizes = { sm: 'sm', md: 'default', lg: 'lg', xl: 'xl' } as const;
const iconColors = {
    default: 'text-foreground',
    muted: 'text-muted-foreground',
    primary: 'text-primary',
    secondary: 'text-secondary-foreground',
    outline: 'text-foreground',
    destructive: 'text-[color-mix(in_oklab,var(--destructive)_60%,var(--color-red-500))]',
    warning: 'text-[color-mix(in_oklab,var(--warning)_60%,var(--color-yellow-400))]',
    success: 'text-[color-mix(in_oklab,var(--success)_60%,var(--color-green-500))]'
};
const solidColors = {
    default: 'bg-primary text-primary-foreground',
    muted: 'bg-muted text-muted-foreground',
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    outline: 'border border-border bg-transparent text-foreground',
    destructive: 'bg-[color-mix(in_oklab,var(--destructive)_60%,var(--color-red-500))] text-background',
    warning: 'bg-[color-mix(in_oklab,var(--warning)_60%,var(--color-yellow-400))] text-background',
    success: 'bg-[color-mix(in_oklab,var(--success)_60%,var(--color-green-500))] text-background'
};

const glyphs = new Map<IconName, Promise<ReturnType<typeof createLucideIcon>>>();

/** Caches on-demand glyphs without suspending the containing page or changing icon dimensions. */
export function Icon({
    icon,
    size = 'md',
    tile,
    tone,
    ...props
}: Omit<PublicProps<ComponentProps<'svg'>>, 'size'> & {
    icon: IconName;
    size?: keyof typeof iconSizes;
    tile?: NonNullable<ComponentProps<typeof IconTile>['variant']>;
    tone?: keyof typeof iconColors;
}) {
    // Share both in-flight work and rendered components for repeated uses of the same icon.
    const [loaded, setLoaded] = useState<{ name: IconName; glyph: ReturnType<typeof createLucideIcon> }>();
    useEffect(() => {
        let active = true;
        let pending = glyphs.get(icon);
        if (!pending) {
            pending = icons.load(icon).then((data) => createLucideIcon(data));
            glyphs.set(icon, pending);
        }
        void pending.then(
            (glyph) => {
                if (active) setLoaded({ name: icon, glyph });
            },
            () => {
                if (glyphs.get(icon) === pending) glyphs.delete(icon);
                if (active) setLoaded({ name: icon, glyph: TriangleExclamationPoint });
            }
        );
        return () => {
            active = false;
        };
    }, [icon]);
    const Component = loaded?.name === icon ? loaded.glyph : emptyIcon;

    const glyph = (
        <Component
            data-slot="icon"
            data-size={size}
            aria-hidden="true"
            className={cn('shrink-0', iconSizes[size], !tile && tone && iconColors[tone])}
            {...controlProps(props)}
        />
    );

    return tile ? (
        <IconTile
            variant={tile}
            size={tileSizes[size]}
            className={tone ? (tile === 'solid' ? solidColors[tone] : iconColors[tone]) : undefined}
        >
            {glyph}
        </IconTile>
    ) : (
        glyph
    );
}
