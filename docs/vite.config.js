import tailwindcss from '@tailwindcss/vite';
import { docs } from '@xlonglink/core/vite';

export default {
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [tailwindcss(), docs()]
};
