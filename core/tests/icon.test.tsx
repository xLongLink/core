import { afterEach, expect, it, vi } from 'bun:test';

import * as icons from '../src/lib/icons';
import { Icon } from '../src/ui/icon';
import { actAsync, withMounted } from './render';

afterEach(() => {
    vi.restoreAllMocks();
});

it('keeps a decorative warning glyph after deferred loading fails', async () => {
    // A network failure must leave a stable fallback, not an unlabeled image or a broken action.
    vi.spyOn(icons, 'load').mockRejectedValue(new Error('Icon unavailable'));
    vi.useFakeTimers();

    try {
        await withMounted(<Icon icon="search" size="md" />, async (output) => {
            await actAsync(async () => {
                await vi.runAllTimersAsync();
            });

            expect(output.querySelector('svg')?.classList.contains('lucide-triangle-exclamation-point')).toBe(true);
            expect(output.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
        });
    } finally {
        vi.useRealTimers();
    }
});
