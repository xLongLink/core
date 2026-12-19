import { useRef, useTransition } from 'react';

export function useConfirmAction() {
    const inFlight = useRef(false);
    const [isPending, startTransition] = useTransition();

    function run(action: () => unknown) {
        if (inFlight.current) return;
        inFlight.current = true;
        let result: unknown;
        try {
            result = action();
        } catch (error) {
            inFlight.current = false;
            throw error;
        }
        if (!result || typeof result !== 'object' || !('then' in result) || typeof result.then !== 'function') {
            inFlight.current = false;
            return;
        }

        startTransition(async () => {
            try {
                await result;
            } finally {
                inFlight.current = false;
            }
        });
    }

    return { isPending, inFlight, run };
}
