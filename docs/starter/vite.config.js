import { docs } from './guides.ts';

export default {
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: docs()
};
