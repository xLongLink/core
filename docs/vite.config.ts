import { defineConfig } from 'vite';
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default defineConfig({
    plugins: [fumadocsMdx({
        globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
    })]
});
