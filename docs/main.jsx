import { createRoot } from 'react-dom/client';
import { createPages, Documentation } from '@xlonglink/core/docs';
import { Logo } from '@xlonglink/core/react';
import { LandingPage } from './src/index.jsx';
import './style.css';

const github = 'https://github.com/xLongLink/core';
const base = import.meta.env.BASE_URL;
const files = import.meta.glob('./**/*.{md,mdx}', { base: './src', eager: true });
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

const container = document.getElementById('root');
const root = createRoot(container);
const routes = new Set([base, ...layout.pages.map(page => page.url)]);

/** Reuse the mounted reader when navigating between guides. */
function renderPage() {
    const pathname = location.pathname.replace(/\/index\.html$/, '/');
    root.render(
        pathname === base
            ? <LandingPage {...layout} />
            : <Documentation {...layout} pathname={pathname} editPage={editPage} />
    );
}

container.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
    if (!routes.has(link.pathname) || link.pathname === location.pathname && link.hash) return;

    event.preventDefault();
    link.closest('dialog')?.close();
    if (link.href !== location.href) history.pushState(null, '', link.href);
    window.scrollTo(0, 0);
    renderPage();
});

window.addEventListener('popstate', renderPage);
renderPage();
