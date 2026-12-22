import { expect, it, vi } from 'bun:test';

import { useState } from 'react';

import { Image, Logo } from '../src/ui';
import { actAsync, withMounted } from './render';

it('keeps the primary logo available when the dark artwork fails to decode', async () => {
    // Arrange
    using complete = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get');
    complete.mockReturnValue(false);
    await withMounted(<Logo src="/light.svg" darkSrc="/dark.svg" alt="Supplier" />, async (output) => {
        const light = output.querySelector<HTMLImageElement>('img[src="/light.svg"]');
        const dark = output.querySelector('img[src="/dark.svg"]');
        if (!light || !dark) throw new Error('Missing logo artwork');

        // Act
        await actAsync(() => {
            light.dispatchEvent(new Event('load'));
            dark.dispatchEvent(new Event('error'));
        });

        // Assert
        expect(output.querySelector('img')).toBe(light);
        expect(output.contains(dark)).toBe(false);
        expect(output.querySelector('[aria-label="Supplier: Logo unavailable"]')).not.toBeNull();
        expect(output.querySelector('[role="status"]')).toBeNull();
    });
});

it('removes a failed optional frame and renders a replacement without hiding other fallbacks', async () => {
    // Arrange
    function Gallery() {
        const [src, setSrc] = useState('/banner.png');
        return (
            <>
                <section>
                    <Image src={src} alt="" ratio={2} hideOnError />
                </section>
                <Image src="/banner.png" alt="" />
                <button onClick={() => setSrc('/replacement.png')}>Replace</button>
            </>
        );
    }
    await withMounted(<Gallery />, async (output) => {
        const frame = output.querySelector('section');
        const images = output.querySelectorAll('img');
        expect(images).toHaveLength(2);

        // Act
        await actAsync(() => {
            for (const image of images) image.dispatchEvent(new Event('error'));
        });

        // Assert
        expect(frame?.childElementCount).toBe(0);
        expect(output.querySelector('[role="status"]')?.textContent).toBe('Photo unavailable');
        await actAsync(() => output.querySelector('button')?.click());
        expect(frame?.querySelector('img')?.getAttribute('src')).toBe('/replacement.png');
    });
});
