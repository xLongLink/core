import { mdx } from 'docs-starter/plugin.ts';
import tailwind from 'bun-plugin-tailwind';

const plugin = mdx({
    transform(source) {
        return source.replace(/^```jsx live\r?\n([\s\S]*?)^```$/gm, '$1\n$&');
    },
    navigation(source) {
        return source.match(/^import .*?\r?\n\r?\nexport const sketch = \([\s\S]*?^\);/m)?.[0] ?? '';
    }
});
export default plugin;
export const plugins = [plugin, tailwind];
