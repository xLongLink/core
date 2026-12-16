import { createRoot } from 'react-dom/client';
import { Documentation, createPages, type DocumentModule } from '@xlonglink/docs';
import '@xlonglink/docs/styles.css';

const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    base: './content',
    eager: true
});

createRoot(document.getElementById('root')!).render(
    <Documentation pages={createPages(files, '/')} pathname={location.pathname} github="https://github.com/xLongLink/core" />
);
