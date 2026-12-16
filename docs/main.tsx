import { createRoot } from 'react-dom/client';
import { DocsLayout, Documentation, createPages, type DocumentModule } from '@xlonglink/docs';
import logo from '@xlonglink/brand/assets/longlink-logo-dark.svg';
import Home from './index';
import '@xlonglink/docs/styles.css';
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

createRoot(document.getElementById('root')!).render(
    location.pathname === '/'
        ? <DocsLayout {...layout}><Home /></DocsLayout>
        : <Documentation {...layout} pathname={location.pathname}
            editPage={source => import.meta.env.DEV
                ? () => fetch(`/__open-in-editor?file=${encodeURIComponent(`content/${source}`)}`)
                : `${github}/edit/main/docs/content/${source}`}
        />
);
