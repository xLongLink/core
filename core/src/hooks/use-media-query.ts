import { useCallback, useMemo, useSyncExternalStore } from 'react';

/** Observes native media queries without remounting responsive content. */
export function useMediaQuery(query: string) {
    const media = useMemo(() => globalThis.window?.matchMedia?.(query), [query]);
    const subscribe = useCallback(
        (notify: () => void) => {
            media?.addEventListener('change', notify);
            return () => media?.removeEventListener('change', notify);
        },
        [media]
    );

    return useSyncExternalStore(
        subscribe,
        () => media?.matches ?? false,
        () => false
    );
}
