import { useContext, useEffect } from 'react';
import { DialogActivityContext } from '../runtime/view-capabilities.js';

export function useDialogActivity(open: boolean) {
    const activity = useContext(DialogActivityContext);
    useEffect(() => {
        if (!open || !activity) return;
        activity(true);
        return () => activity(false);
    }, [open, activity]);
}
