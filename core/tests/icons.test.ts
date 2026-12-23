import { expect, it } from 'bun:test';

import { iconNames, isIconName } from '../src/icons';
import { load } from '../src/lib/icons';

it('loads installed glyphs and rejects inherited catalog names', async () => {
    // Act
    const data = await load('search');

    // Assert
    expect(data.node.length).toBeGreaterThan(0);
    expect(iconNames).toContain('search');
    expect(isIconName('search')).toBe(true);
    expect(isIconName('__proto__')).toBe(false);
    await expect(load('__proto__')).rejects.toThrow('Unknown Lucide icon');
});
