import { createRoot } from 'react-dom/client';
import { createPages, Documentation } from '@xlonglink/core/docs';
import { Logo } from '@xlonglink/core/react';
import { LandingPage } from './src/index.jsx';
import './style.css';

const github = 'https://github.com/xLongLink/core';
const base = import.meta.env.BASE_URL;
const files = import.meta.glob('./**/*.{md,mdx}', { base: './src', eager: true });
const pathname = location.pathname.replace(/(?:index)?\.html$/, '');
const layout = {
    pages: createPages(files, base),
    home: { title: 'LongLink Core', href: base },
    logo: <Logo size={28} aria-hidden />,
    github
};

/** Open a guide in the local editor through Vite. */
async function openEditor(file) {
    try {
        const response = await fetch(`/__open-in-editor?file=${encodeURIComponent(file)}`);
        if (response.ok) return;
    } catch {
        // A disconnected dev server needs the same fallback.
    }
    window.alert(`Could not open the editor. Open docs/${file} manually.`);
}

/** Use the editor in development and GitHub in production. */
function editPage(source) {
    const file = `src/${source}`;
    return import.meta.env.DEV ? () => openEditor(file) : `${github}/edit/main/docs/${file}`;
}

createRoot(document.getElementById('root')).render(
    pathname === base
        ? <LandingPage {...layout} />
        : <Documentation {...layout} pathname={pathname} editPage={editPage} />
);
