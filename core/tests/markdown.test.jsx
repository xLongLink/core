/** @jest-environment node */
import { expect, it } from 'bun:test';

import { evaluate } from '@mdx-js/mdx';
import { renderToStaticMarkup } from 'react-dom/server';
import * as runtime from 'react/jsx-runtime';

import { docsComponents } from '../src/docs';
import { rehypeHighlight, remarkTabs } from '../src/markdown';

it('keeps language labels and both token colors when rendering a tabbed Markdown example', async () => {
    const source = `:::tabs

\`\`\`js title="JavaScript"
const total = 42;
\`\`\`

\`\`\`ts title="TypeScript"
const total: number = 42;
\`\`\`

:::`;
    const { default: Guide } = await evaluate(source, {
        ...runtime,
        remarkPlugins: [remarkTabs],
        rehypePlugins: [rehypeHighlight]
    });
    const html = renderToStaticMarkup(<Guide components={docsComponents} />);
    expect(html).toContain('class="language-js"');
    const keyword = html.match(/<span [^>]+>const<\/span>/u)?.[0];
    expect(keyword).toContain('--shiki-light:');
    expect(keyword).toContain('--shiki-dark:');
});
