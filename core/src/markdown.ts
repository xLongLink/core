import shiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import type { Preset } from 'unified';

import { DEFAULT_CODE_BLOCK_THEMES } from './lib/code-block/themes.js';

export { remarkTabs } from './remark.js';

const highlight: RehypeShikiOptions = {
    themes: DEFAULT_CODE_BLOCK_THEMES,
    defaultColor: false,
    addLanguageClass: true
};

export const rehypeHighlight: Preset = { plugins: [[shiki, highlight]] };
