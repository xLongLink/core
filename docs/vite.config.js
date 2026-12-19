import tailwindcss from '@tailwindcss/vite';
import { docs } from './guides.ts';
import { examples } from './examples.ts';

export default {
    build: { cssTarget: 'esnext' },
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [tailwindcss(), examples(), docs()]
};
