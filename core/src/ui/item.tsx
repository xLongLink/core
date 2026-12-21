import { type ComponentPropsWithoutRef, useCallback, useState } from 'react';

import { controlProps, type PublicProps } from '../lib/props.js';

/** Adjusts one child within a Stack or Grid. */
export function Item({
    size,
    columns,
    align,
    isScrollable,
    ...props
}: PublicProps<ComponentPropsWithoutRef<'div'>> & {
    size?: 'static' | 'fill';
    columns?: number | 'full';
    align?: 'start' | 'center' | 'end' | 'stretch';
    isScrollable?: boolean;
}) {
    const [overflows, setOverflows] = useState(false);

    // Name scroll regions only while overflowing, including changes within retained children.
    const ref = useCallback((element: HTMLDivElement | null) => {
        if (!element) return;

        const lifetime = new AbortController();

        const measure = () => {
            if (lifetime.signal.aborted || !element.clientWidth || !element.clientHeight) return;

            setOverflows(
                element.scrollHeight - element.clientHeight > 1 || element.scrollWidth - element.clientWidth > 1
            );
        };

        const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure);

        const observeChildren = () => {
            resize?.disconnect();
            resize?.observe(element);

            for (const child of element.children) resize?.observe(child);

            measure();
        };

        const mutations = new MutationObserver(observeChildren);
        mutations.observe(element, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['class', 'dir', 'hidden', 'style']
        });
        observeChildren();
        const { signal } = lifetime;
        window.addEventListener('resize', measure, { signal });
        window.visualViewport?.addEventListener('resize', measure, { signal });
        element.addEventListener('load', measure, { capture: true, signal });
        element.addEventListener('transitionend', measure, { signal });
        element.addEventListener('animationend', measure, { signal });
        document.fonts?.addEventListener?.('loadingdone', measure, { signal });
        void document.fonts?.ready.then(measure);

        return () => {
            lifetime.abort();
            resize?.disconnect();
            mutations.disconnect();
        };
    }, []);

    // Preserve intrinsic flex bases: fill grows without forcing an equal zero basis.
    return (
        <div
            data-slot="item"
            ref={isScrollable ? ref : undefined}
            className="min-h-0 min-w-0"
            role={isScrollable && overflows ? 'group' : undefined}
            aria-label={isScrollable && overflows ? 'Content' : undefined}
            {...controlProps(props)}
            style={{
                flexGrow: size === 'fill' ? 1 : undefined,
                flexShrink: size === 'static' ? 0 : undefined,
                gridColumn:
                    columns === undefined
                        ? undefined
                        : columns === 'full'
                          ? '1 / -1'
                          : `span min(${Math.max(1, columns)}, var(--grid-count, 1))`,
                overflow: isScrollable ? 'auto' : undefined,
                alignSelf: align
            }}
        />
    );
}
