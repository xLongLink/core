import { it, expect } from 'vitest';
import { load } from '../src/views/lib/icons';

it('loads installed glyphs and rejects inherited catalog names', async () => {
    // Act
    const data = await load('search');

    // Assert
    expect(data.node.length).toBeGreaterThan(0);
    await expect(load('__proto__')).rejects.toThrow('Unknown Lucide icon');
});
