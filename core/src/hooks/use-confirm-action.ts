import { useCallback, useRef, useTransition } from 'react';

export function useConfirmAction() {
    const inFlight = useRef(false);
    const [isPending, startTransition] = useTransition();

    // Block reentrant clicks before React commits the pending state.
    const run = useCallback((action: () => unknown) => {
        if (inFlight.current) return false;
        inFlight.current = true;
        let result: unknown;
        try {
            result = action();
            if (!result || typeof result !== 'object' || !('then' in result) || typeof result.then !== 'function') {
                inFlight.current = false;
                return true;
            }
        } catch (error) {
            inFlight.current = false;
            throw error;
        }
        startTransition(async () => {
            try {
                await Promise.resolve(result);
            } finally {
                inFlight.current = false;
            }
        });
        return true;
    }, []);

    return { isPending, run };
}
