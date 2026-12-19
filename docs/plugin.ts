import { mdx } from 'docs-starter/plugin.ts';
import tailwind from 'bun-plugin-tailwind';

const plugin = mdx({
    transform(source) {
        const page = source.replace(/^```jsx live\r?\n([\s\S]*?)^```$/gm, '$1\n$&');
        if (page === source) return source;
        return `<Preview title={frontmatter.title}><Example /></Preview>\n\n${page}`;
    },
    navigation(source) {
        return source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
    }
});
export default plugin;
export const plugins = [plugin, tailwind];
