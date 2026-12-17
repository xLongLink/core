import tailwindcss from '@tailwindcss/vite';
import { fumadocsMdx } from 'fumadocs-mdx/vite';

export default {
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [
        tailwindcss(),
        fumadocsMdx({
            globalOptions: { mdxOptions: { rehypeCodeOptions: { addLanguageClass: true } } }
        })
    ]
};
