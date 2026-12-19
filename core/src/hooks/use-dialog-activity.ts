import { useEffect } from 'react';

export function useDialogActivity(open: boolean, activity?: (open: boolean) => void) {
    useEffect(() => {
        if (!open || !activity) return;
        activity(true);
        return () => activity(false);
    }, [open, activity]);
}
