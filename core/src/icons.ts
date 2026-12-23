import { imports, isIconName } from './lib/icon-catalog.js';

export { isIconName };

export const iconNames = Object.freeze(Object.keys(imports).filter(isIconName));
