import type { VariantProps } from 'class-variance-authority';
import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, MouseEvent, Ref } from 'react';

import { useConfirmAction } from '../hooks/use-confirm-action.js';
import { buttonVariants } from '../lib/native-button.js';
import { Anchor } from '../lib/navigation.js';
import { Spinner } from '../lib/spinner.js';
import { cn } from '../utils.js';

type LinkProps = Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'className' | 'style' | 'dangerouslySetInnerHTML' | 'onClick' | 'download'
> &
    VariantProps<typeof buttonVariants> & {
        href: string;
        tone?: 'muted';
        download?: string | boolean;
        disabled?: boolean;
        isExternalLink?: boolean;
        ref?: Ref<HTMLAnchorElement>;
        fullWidth?: boolean;
        onClick?: (event: MouseEvent<HTMLAnchorElement>) => unknown;
    };

export function Link(props: LinkProps) {
    const {
        variant = 'link',
        tone,
        size = variant === 'link' ? null : 'default',
        ref,
        fullWidth,
        isExternalLink = false,
        disabled,
        onClick,
        onAuxClick,
        children,
        href: suppliedHref,
        target: suppliedTarget,
        rel,
        download,
        ...anchor
    } = props;
    const { isPending, run } = useConfirmAction();
    const blocked = disabled || isPending;
    const href = blocked ? undefined : suppliedHref;
    const url = href && URL.canParse(href) ? new URL(href) : undefined;
    const isContactLink = url?.protocol === 'mailto:' || url?.protocol === 'tel:';
    const opensNewTab = isExternalLink && !isContactLink;
    const target = opensNewTab ? '_blank' : suppliedTarget;
    const anchorProps = {
        ...anchor,
        ref,
        style: undefined,
        target,
        rel: target === '_blank' ? [...new Set(`${rel ?? ''} noopener noreferrer`.trim().split(/\s+/))].join(' ') : rel,
        'aria-disabled': blocked || undefined,
        'aria-busy': isPending || undefined,
        tabIndex: blocked ? 0 : anchor.tabIndex,
        className: cn(
            buttonVariants({ variant, size }),
            variant === 'link' && tone === 'muted' && 'text-muted-foreground',
            'min-h-min max-w-full gap-1.5 align-baseline wrap-anywhere whitespace-normal aria-disabled:pointer-events-none aria-disabled:opacity-50',
            fullWidth && 'w-full'
        ),
        onAuxClick,
        onClick: (event: MouseEvent<HTMLAnchorElement>) => {
            if (!href) event.preventDefault();
            if (blocked || !run(() => onClick?.(event))) {
                event.preventDefault();
                event.stopPropagation();
            }
        }
    };

    return (
        <Anchor {...anchorProps} href={href || undefined} download={download} isExternalLink={isExternalLink}>
            {isPending && <Spinner />}
            {children}
            {opensNewTab && <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />}
            {opensNewTab && <span className="sr-only">(opens in new tab)</span>}
        </Anchor>
    );
}

/** Owns async action state without changing the button or its focus during pending work. */
