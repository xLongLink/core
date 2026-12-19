import tailwindcss from '@tailwindcss/vite';
import { docs } from './guides.ts';

export default {
    build: { cssTarget: 'esnext' },
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [tailwindcss(), docs()]
};
