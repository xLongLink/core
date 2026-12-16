import { createRoot } from 'react-dom/client';
import { DocsLayout, Documentation, createPages, type DocumentModule } from '@xlonglink/core/docs';
import logo from '@xlonglink/core/brand/assets/longlink-logo-dark.svg';
import Home from './index';
import '@xlonglink/core/styles.css';
import './style.css';

const github = 'https://github.com/xLongLink/core';
const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', {
    base: './content',
    eager: true
});
const layout = {
    pages: createPages(files, '/'),
    home: { title: 'LongLink Core', href: '/' },
    logo: <img src={logo} alt="" />,
    github
};

async function openEditor(source: string) {
    const file = `content/${source}`;
    try {
        const response = await fetch(`/__open-in-editor?file=${encodeURIComponent(file)}`);
        if (response.ok) return;
    } catch {
        // A disconnected dev server needs the same fallback.
    }
    window.alert(`Could not open the editor. Open docs/${file} manually.`);
}

createRoot(document.getElementById('root')!).render(
    location.pathname === '/'
        ? <DocsLayout {...layout}><Home /></DocsLayout>
        : <Documentation {...layout} pathname={location.pathname}
            editPage={source => import.meta.env.DEV
                ? () => openEditor(source)
                : `${github}/edit/main/docs/content/${source}`}
        />
);
