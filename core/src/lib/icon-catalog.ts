import type { IconName } from 'lucide-react/dynamic';
import imports from 'lucide-react/dynamicIconImports.mjs';

export { imports };

export function isIconName(name: string): name is IconName {
    return Object.hasOwn(imports, name);
}
