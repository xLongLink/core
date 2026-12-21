import { expect, it, vi } from 'bun:test';

import { useLayoutEffect, useState } from 'react';

import { useObjectUrl } from '../src/hooks/use-object-url';
import { actAsync, withMounted } from './render';

it('does not expose a revoked URL when the same Blob returns after removal', async () => {
    // Arrange
    const body = new Blob(['image'], { type: 'image/png' });
    const sources: string[] = [];
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValueOnce('blob:first').mockReturnValueOnce('blob:next');
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

    function Preview() {
        const [visible, setVisible] = useState(true);
        const src = useObjectUrl(visible ? body : undefined);
        useLayoutEffect(() => {
            if (src) sources.push(src);
        }, [src]);
        return (
            <>
                <button type="button" onClick={() => setVisible(!visible)}>
                    Toggle
                </button>
                <img src={src} alt="Preview" />
            </>
        );
    }

    try {
        await withMounted(<Preview />, async (output) => {
            const toggle = output.querySelector('button');
            if (!toggle) throw new Error('Expected preview controls');

            // Act
            await actAsync(() => toggle.click());

            // Assert
            expect(output.querySelector('img')?.getAttribute('src')).toBeNull();
            expect(revoke).toHaveBeenCalledExactlyOnceWith('blob:first');

            // Act
            await actAsync(() => toggle.click());

            // Assert
            expect(output.querySelector('img')?.getAttribute('src')).toBe('blob:next');
            expect(sources).toStrictEqual(['blob:first', 'blob:next']);
        });
        expect(revoke.mock.calls).toStrictEqual([['blob:first'], ['blob:next']]);
    } finally {
        create.mockRestore();
        revoke.mockRestore();
    }
});
