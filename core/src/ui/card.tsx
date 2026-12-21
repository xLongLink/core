import type { ComponentProps, KeyboardEvent, MouseEvent, ReactNode, SyntheticEvent } from 'react';
import * as React from 'react';

import type { PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';
import { Link } from './link.js';

function preventActivation(event: SyntheticEvent) {
    event.preventDefault();
    event.stopPropagation();
}

function preventActivationKey(event: KeyboardEvent) {
    if (event.key === ' ' || event.key === 'Enter') event.preventDefault();
}

/** Surface gestures must not steal nested controls, portal events, or text selection. */
function isSurfaceActivation(event: MouseEvent<HTMLElement>) {
    const root = event.currentTarget;
    const target = event.target;

    if (event.defaultPrevented || !(target instanceof Element) || !root.contains(target)) return false;

    if (root.closest('[inert]')) return false;

    // A nested card or control owns its event, including disabled and editable controls.
    const control = target.closest(
        'a,button,input,select,textarea,summary,label,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="link"],[role="checkbox"],[role="radio"],[role="switch"],[role="tab"],[role="menuitem"],[role="option"],[role="combobox"],[role="listbox"],[role="slider"],[role="spinbutton"],[tabindex],[data-pressable-container]'
    );

    if (control && control !== root && root.contains(control)) return false;

    const selection = root.ownerDocument.getSelection();

    return !selection || selection.isCollapsed || !root.contains(selection.anchorNode);
}

/** Activates the card's native anchor synchronously, preserving the user's navigation gesture. */
function activateLink(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented) return;
    event.preventDefault();

    // Use the resolved, validated destination on the primary anchor rather than the raw card href.
    const anchor = event.currentTarget.querySelector<HTMLAnchorElement>(':scope > a[href]');

    if (!anchor) return;

    // Open during the original middle-button event so the browser retains its tab and focus policy.
    if (event.button === 1) {
        const destination = new URL(anchor.href);

        if (destination.protocol !== 'http:' && destination.protocol !== 'https:') return;

        window.open(anchor.href, '_blank', 'noopener,noreferrer');

        return;
    }

    // Forward surface clicks to the primary link without crossing the asynchronous host bridge.
    anchor.dispatchEvent(
        new window.MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            button: event.button,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey
        })
    );
}

type CardInteraction =
    | {
          onClick?: (event: MouseEvent<HTMLElement>) => void;
          href?: never;
          target?: never;
          selected?: never;
          onSelectedChange?: never;
      }
    | { href: string; target?: string; onClick?: never; selected?: never; onSelectedChange?: never }
    | {
          selected: boolean;
          onSelectedChange: (selected: boolean) => void;
          onClick?: never;
          href?: never;
          target?: never;
      };

type CardProps = CardInteraction &
    Omit<PublicProps<ComponentProps<typeof CardRoot>>, 'onClick' | 'onChange' | 'title'> & {
        onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void;
        title?: ReactNode;
        description?: ReactNode;
        action?: ReactNode;
        footer?: ReactNode;
        padding?: 'default' | 'none';
        label?: string;
        disabled?: boolean;
    };

/** The surface has at most one primary interaction, independent of nested controls. */
export function Card({
    title,
    description,
    action,
    footer,
    padding = 'default',
    label = typeof title === 'string' ? title : 'Card',
    onClick,
    href,
    target,
    onNavigate,
    disabled = false,
    selected,
    onSelectedChange,
    children,
    onMouseUp,
    inert,
    ...props
}: CardProps) {
    const interactions = [href, onClick, onSelectedChange].filter((value) => value !== undefined);
    if (interactions.length > 1) throw new Error('Card accepts only one of href, onClick, or onSelectedChange.');
    if (href !== undefined && typeof href !== 'string') throw new Error('Card href must be a string.');
    if (onClick !== undefined && typeof onClick !== 'function') throw new Error('Card onClick must be a function.');
    if (
        (selected !== undefined || onSelectedChange !== undefined) &&
        (typeof selected !== 'boolean' || typeof onSelectedChange !== 'function')
    )
        throw new Error('Selectable cards require both selected and onSelectedChange.');
    if (target !== undefined && href === undefined) throw new Error('Card target requires href.');

    const interactive = interactions.length === 1;
    const blocked = disabled || inert;
    const hasBody = children != null && children !== false;

    // The surface forwards only its own gestures; native controls supply keyboard and accessibility semantics.
    return (
        <CardRoot
            {...props}
            className={cn(
                interactive &&
                    'relative cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring [&>[data-slot=card-control]]:sr-only',
                interactive && disabled && 'cursor-default opacity-50',
                selected && 'outline-2 -outline-offset-2 outline-ring',
                padding === 'none' && 'py-0'
            )}
            style={undefined}
            data-pressable-container={interactive ? '' : undefined}
            data-selected={selected ? '' : undefined}
            data-disabled={interactive && disabled ? '' : undefined}
            inert={inert}
            onClick={
                interactive && !blocked
                    ? (event) => {
                          if (event.button !== 0 || !isSurfaceActivation(event)) return;

                          if (onSelectedChange) onSelectedChange(!selected);
                          else if (onClick) onClick(event);
                          else activateLink(event);
                      }
                    : undefined
            }
            onMouseUp={(event) => {
                onMouseUp?.(event);

                if (href !== undefined && !blocked && event.button === 1 && isSurfaceActivation(event))
                    activateLink(event);
            }}
        >
            {onSelectedChange && (
                <input
                    data-slot="card-control"
                    type="checkbox"
                    aria-label={label}
                    aria-disabled={disabled || undefined}
                    checked={selected}
                    onClick={blocked ? preventActivation : undefined}
                    onChange={() => {
                        if (!blocked) onSelectedChange(!selected);
                    }}
                    onKeyDown={(event) => {
                        // eslint-disable-next-line @typescript-eslint/no-deprecated -- Safari can clear isComposing before the IME keydown.
                        if (event.nativeEvent.isComposing || event.keyCode === 229) return;

                        if (blocked) preventActivationKey(event);
                        else if (event.key === 'Enter') {
                            event.preventDefault();
                            onSelectedChange(!selected);
                        }
                    }}
                />
            )}
            {onClick && (
                <button
                    data-slot="card-control"
                    type="button"
                    aria-label={label}
                    aria-disabled={disabled || undefined}
                    onClick={blocked ? preventActivation : onClick}
                    onKeyDown={blocked ? preventActivationKey : undefined}
                />
            )}
            {href !== undefined && (
                <Link
                    data-slot="card-control"
                    href={href}
                    onClick={onNavigate}
                    disabled={blocked}
                    target={target ?? '_self'}
                    aria-label={label}
                    onKeyDown={blocked ? preventActivationKey : undefined}
                />
            )}
            {(title != null || description != null || action != null) && (
                <CardHeader className={cn('gap-x-3 gap-y-0', hasBody && 'border-b')}>
                    {title != null && <CardTitle>{title}</CardTitle>}
                    {description != null && <CardDescription>{description}</CardDescription>}
                    {action != null && (
                        <CardAction
                            className={
                                title == null && description == null ? 'col-span-2 col-start-1 w-full' : undefined
                            }
                        >
                            {action}
                        </CardAction>
                    )}
                </CardHeader>
            )}
            {hasBody && <CardContent className={padding === 'none' ? 'flex-1 px-0' : 'flex-1'}>{children}</CardContent>}
            {footer != null && (
                <CardFooter className="justify-between gap-2 bg-transparent py-1.5 text-xs text-muted-foreground">
                    {footer}
                </CardFooter>
            )}
        </CardRoot>
    );
}

function CardRoot({
    className,
    size = 'default',
    ...props
}: React.ComponentProps<'div'> & { size?: 'default' | 'sm' }) {
    return (
        <div
            data-slot="card"
            data-size={size}
            className={cn(
                'group/card @container/card flex min-w-0 flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm wrap-anywhere text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
                '@max-sm/card:*:[--card-spacing:--spacing(3)]',
                className
            )}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="card-header"
            className={cn(
                'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)',
                className
            )}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="card-title"
            className={cn('text-base leading-snug font-medium group-data-[size=sm]/card:text-sm', className)}
            {...props}
        />
    );
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="card-description" className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="card-action"
            className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
            {...props}
        />
    );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="card-content" className={cn('px-(--card-spacing)', className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="card-footer"
            className={cn('flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)', className)}
            {...props}
        />
    );
}
