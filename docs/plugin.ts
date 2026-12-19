import { mdx } from 'docs-starter/plugin.ts';
import tailwind from 'bun-plugin-tailwind';

/** Display the live example as copyable JSX without MDX-only exports. */
function transform(source: string, path: string) {
    if (!path.includes('/src/components/')) return source;
    const section = source
        .replaceAll('\r\n', '\n')
        .split(/^## Example\n/m)[1]
        ?.split(/^## /m)[0]
        .trim();
    if (!section || !/^export (function \w+|const Example = )/m.test(section)) {
        throw new Error(`Missing component example in ${path}`);
    }
    const code = section
        .replace(/^export const Example = (\/\*\* .*? \*\/\n)?function /m, '$1export default function ')
        .replace(/^export (const |function )/gm, '$1');
    return source.replace(/^## Example$/m, () => `## Example\n\n\`\`\`jsx\n${code}\n\`\`\``);
}

const plugin = mdx({
    transform,
    navigation(source) {
        return source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
    }
});
export default plugin;
export const plugins = [plugin, tailwind];
