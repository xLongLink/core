import { defineConfig } from 'vite';
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default defineConfig({
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [fumadocsMdx({
        globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
    })]
});
