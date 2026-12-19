import { cn } from '../utils.js';
import { ArrowUpRight } from 'lucide-react';
import { Spinner } from '../lib/spinner.js';
import { buttonVariants } from '../lib/native-button.js';
import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import type { VariantProps } from 'class-variance-authority';
import { useConfirmAction } from '../hooks/use-confirm-action.js';
import {
    type Ref,
    type RefCallback,
    type DOMAttributes,
    type MouseEvent,
    type AnchorHTMLAttributes,
    type ButtonHTMLAttributes
} from 'react';

type LinkElementProps<Props extends DOMAttributes<HTMLElement>, OtherProps> = Omit<
    Props,
    'href' | 'download' | 'onClick' | 'type' | 'className' | 'style' | 'dangerouslySetInnerHTML'
> & { onClick?: (...args: Parameters<NonNullable<Props['onClick']>>) => unknown } & {
    [Key in Exclude<keyof OtherProps, keyof Props | 'href' | 'download' | 'disabled'>]?: never;
};

type NavigationProps = LinkElementProps<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    ButtonHTMLAttributes<HTMLButtonElement>
> & { href: string; download?: string | boolean; disabled?: boolean; isExternalLink?: boolean };

type ButtonLinkProps = LinkElementProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    AnchorHTMLAttributes<HTMLAnchorElement>
>;

type CallbackProps = ButtonLinkProps &
    Required<Pick<ButtonLinkProps, 'onClick'>> & { href?: never; download?: never; isExternalLink?: never };

type ActionLinkProps = CallbackProps & { ref?: RefCallback<HTMLElement> };

type LinkProps = (NavigationProps | CallbackProps) &
    VariantProps<typeof buttonVariants> & { ref?: Ref<HTMLElement>; fullWidth?: boolean };

/** Renders navigation as an anchor and callback actions as link-styled buttons. */
export function Link(props: LinkProps) {
    const {
        variant = 'link',
        size = variant === 'link' ? null : 'default',
        ref,
        fullWidth,
        isExternalLink = false,
        ...link
    } = props;
    const elementRef = useMergedRefs(ref, undefined) ?? undefined;
    const className = cn(
        buttonVariants({ variant, size }),
        'align-baseline whitespace-normal aria-disabled:pointer-events-none aria-disabled:opacity-50',
        fullWidth && 'w-full'
    );

    if (link.href === undefined) {
        return <ActionLink {...link} ref={elementRef} className={className} />;
    }

    return <NavigationLink {...link} ref={elementRef} className={className} isExternalLink={isExternalLink} />;
}

function NavigationLink({
    isExternalLink,
    ref: elementRef,
    className,
    ...link
}: NavigationProps & { ref?: RefCallback<HTMLElement>; className: string }) {
    const { isPending, inFlight: navigationInFlight, run } = useConfirmAction();
    const {
        disabled,
        onClick,
        onAuxClick,
        children,
        href: suppliedHref,
        target: suppliedTarget,
        rel,
        download,
        ...anchor
    } = link;
    const blocked = disabled || isPending;
    const href = blocked ? undefined : suppliedHref;
    const url = href && URL.canParse(href) ? new URL(href) : undefined;
    const isContactLink = url?.protocol === 'mailto:' || url?.protocol === 'tel:';
    const opensNewTab = isExternalLink && !isContactLink;
    const target = opensNewTab ? '_blank' : suppliedTarget;
    const anchorProps = {
        ...anchor,
        ref: elementRef,
        style: undefined,
        target,
        rel: target === '_blank' ? [...new Set(`${rel ?? ''} noopener noreferrer`.trim().split(/\s+/))].join(' ') : rel,
        'aria-disabled': blocked || undefined,
        'aria-busy': isPending || undefined,
        tabIndex: blocked ? 0 : anchor.tabIndex,
        className: cn(className, 'gap-1.5'),
        onAuxClick,
        onClick: (event: MouseEvent<HTMLAnchorElement>) => {
            if (blocked || navigationInFlight.current) {
                event.preventDefault();
                event.stopPropagation();

                return;
            }

            if (!href) event.preventDefault();
            run(() => onClick?.(event));
        },
        children: (
            <>
                {isPending && <Spinner aria-label="Loading" className="motion-reduce:animate-none" />}
                {children}
                {opensNewTab && <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />}
                {opensNewTab && <span className="sr-only">(opens in new tab)</span>}
            </>
        )
    };

    return <a {...anchorProps} href={href || undefined} download={download} />;
}

/** Owns async action state without changing the button or its focus during pending work. */
function ActionLink({
    disabled = false,
    onClick,
    onKeyDown,
    children,
    className,
    ...props
}: ActionLinkProps & { className: string }) {
    const { isPending, inFlight: actionInFlight, run } = useConfirmAction();
    const blocked = disabled || isPending;

    // Prevent duplicate actions before React commits the pending state.
    function activate(event: MouseEvent<HTMLButtonElement>) {
        if (blocked || actionInFlight.current) {
            event.preventDefault();
            event.stopPropagation();

            return;
        }

        run(() => onClick?.(event));

        event.preventDefault();
    }

    return (
        <button
            {...props}
            type="button"
            style={undefined}
            aria-disabled={blocked || undefined}
            aria-busy={isPending || undefined}
            onClick={activate}
            onKeyDown={(event) => {
                if (blocked && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();

                    return;
                }

                onKeyDown?.(event);
            }}
            className={cn(className, 'gap-1.5')}
        >
            {isPending && (
                <span role="status" aria-label="Loading" className="inline-flex align-middle">
                    <Spinner aria-hidden="true" className="motion-reduce:animate-none" />
                </span>
            )}
            {children}
        </button>
    );
}
