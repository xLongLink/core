import { defineConfig } from 'vite';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default defineConfig({
    plugins: [fumadocsMdx({
        globalOptions: {
            mdxOptions: {
                remarkPlugins: [remarkMdxMermaid, () => remarkMdxMermaid({ lang: 'meramid' })],
                rehypeCodeOptions: { addLanguageClass: true }
            }
        }
    })]
});
