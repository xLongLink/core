import shiki, { type RehypeShikiOptions } from '@shikijs/rehype';
import slug from 'rehype-slug';
import gfm from 'remark-gfm';
import type { PluggableList, Preset } from 'unified';

import { DEFAULT_CODE_BLOCK_THEMES } from './lib/code-block/themes.js';
import { remarkTabs } from './remark.js';

export { remarkTabs };

const highlight: RehypeShikiOptions = {
    themes: DEFAULT_CODE_BLOCK_THEMES,
    defaultColor: false,
    addLanguageClass: true
};

export const rehypeHighlight: Preset = { plugins: [[shiki, highlight]] };

export const markdown: { remarkPlugins: PluggableList; rehypePlugins: PluggableList } = {
    remarkPlugins: [gfm, remarkTabs],
    rehypePlugins: [slug, rehypeHighlight]
};
