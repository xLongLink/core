/// <reference types="remark-parse" />
/// <reference types="mdast-util-to-hast" />
import type { Root } from 'mdast';
import { directiveFromMarkdown } from 'mdast-util-directive';
import { directive } from 'micromark-extension-directive';
import type { Processor } from 'unified';

function tabs(this: Processor) {
    const data = this.data();
    (data.micromarkExtensions ??= []).push({ flow: directive().flow });
    (data.fromMarkdownExtensions ??= []).push(directiveFromMarkdown());

    return (tree: Root) => {
        for (const group of tree.children) {
            if (group.type !== 'containerDirective' || group.name !== 'tabs') continue;
            if (group.children.length < 2) throw new Error('Expected at least two tabs');
            const labels = new Set<string>();
            group.data = { hName: 'DocsTabs' };
            group.children = group.children.map((node) => {
                let label = '';
                if (node.type === 'code') label = node.meta?.match(/(?:^|\s)title="([^"]+)"/)?.[1]?.trim() ?? '';
                if (node.type === 'containerDirective' && node.name === 'tab')
                    label = node.attributes?.label?.trim() ?? '';
                if (!label || labels.has(label)) {
                    throw new Error(`Missing or duplicate tab label at line ${node.position?.start.line}`);
                }
                labels.add(label);
                return {
                    type: 'containerDirective',
                    name: 'tab',
                    data: { hName: 'div', hProperties: { 'data-label': label } },
                    children: node.type === 'containerDirective' ? node.children : [node]
                };
            });
        }
    };
}

/** Convert titled code fences and labeled tab blocks inside :::tabs to DocsTabs. */
export const remarkTabs = { plugins: [tabs] };
