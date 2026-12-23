import { cva, type VariantProps } from 'class-variance-authority';

import { controlProps, type PublicProps } from '../lib/props.js';
import { Text } from './text.js';

const badgeVariants = cva(
    [
        'relative inline-flex max-w-full items-center justify-center w-fit border font-medium whitespace-nowrap outline-none transition-shadow',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-3'
    ],
    {
        variants: {
            variant: {
                primary: 'border-transparent bg-primary text-primary-foreground',
                outline: 'border-border bg-transparent text-foreground',
                secondary: 'border-transparent bg-secondary text-secondary-foreground',
                warning: 'border-transparent bg-(--badge-warning) text-(--badge-warning-foreground)',
                info: 'border-transparent bg-(--badge-info) text-(--badge-info-foreground)',
                success: 'border-transparent bg-(--badge-success) text-(--badge-success-foreground)',
                destructive: 'border-transparent bg-destructive/10 text-destructive dark:bg-destructive/20'
            },
            size: {
                xs: 'px-1 py-0.25 text-[0.6rem] leading-none h-4 min-w-4 gap-1',
                sm: 'px-1 py-0.25 text-[0.625rem] leading-none h-4.5 min-w-4.5 gap-1',
                md: 'px-1.25 py-0.5 text-xs h-5 min-w-5 gap-1',
                lg: 'px-1.5 py-0.5 text-xs h-5.5 min-w-5.5 gap-1',
                xl: 'px-2 py-0.75 text-sm h-6 min-w-6 gap-1.5'
            },
            /** `sm`: active style radius. `full`: pill radius. */
            radius: { sm: 'rounded-sm', full: 'rounded-full' }
        },
        defaultVariants: { variant: 'primary', size: 'md', radius: 'sm' }
    }
);

interface BadgeProps extends PublicProps<React.ComponentProps<'span'>> {
    variant?: VariantProps<typeof badgeVariants>['variant'];
    size?: VariantProps<typeof badgeVariants>['size'];
    radius?: VariantProps<typeof badgeVariants>['radius'];
}

function Badge({ variant, size, radius, children, ...props }: BadgeProps) {
    return (
        <span {...controlProps(props)} data-slot="badge" className={badgeVariants({ variant, size, radius })}>
            {typeof children === 'string' ? <Text maxLines={1}>{children}</Text> : children}
        </span>
    );
}

export { Badge, type BadgeProps };
