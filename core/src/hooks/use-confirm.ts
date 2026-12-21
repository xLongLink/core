import { useContext } from 'react';

import { ConfirmationContext } from '../lib/confirmation.js';

export type { ConfirmationOptions } from '../lib/confirmation.js';

/** Opens the current confirmation dialog. */
export function useConfirm() {
    const confirm = useContext(ConfirmationContext);
    if (!confirm) throw new Error('useConfirm requires ConfirmationProvider');
    return confirm;
}
