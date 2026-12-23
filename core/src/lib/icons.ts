import type { LucideIconData } from 'lucide-react';

/** Loads only a named Lucide icon, keeping the import catalog out of the initial bundle. */
export async function load(name: string): Promise<LucideIconData> {
    const { imports, isIconName } = await import('./icon-catalog.js');

    if (!isIconName(name)) throw new Error('Unknown Lucide icon');

    const icon = await imports[name]();

    return icon.__iconData;
}
