import { expect, it } from 'bun:test';

import { useState } from 'react';

import { Image } from '../src/ui';
import { actAsync, withMounted } from './render';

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
