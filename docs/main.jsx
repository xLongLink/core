import { useEffect, useState } from 'react';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router';
import { createRoot } from 'react-dom/client';
import { Moon, Sun } from 'lucide-react';
import { DocsLayout } from '@xlonglink/core/docs';
import { components, navigationFor, routes, useGuideLocation } from './pages.jsx';
import { Logo } from '@xlonglink/core/react';
import { LandingPage } from './src/index.jsx';
import './style.css';

const github = 'https://github.com/xLongLink/core';
const base = import.meta.env.BASE_URL;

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

/** Use the system preference until the reader chooses a theme. */
function initialTheme() {
    try {
        const saved = localStorage.getItem('ll-theme');
        if (saved === 'light' || saved === 'dark') return saved;
    } catch {
        // Storage can be disabled.
    }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Keep the selected theme across landing page and guide navigation. */
function App() {
    const location = useGuideLocation();
    const { pathname } = location;
    const guide = routes.find((item) => item.url === pathname);
    const [theme, setTheme] = useState(initialTheme);
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
    }, [theme]);
    const next = theme === 'dark' ? 'light' : 'dark';

    function toggleTheme() {
        setTheme(next);
        try {
            localStorage.setItem('ll-theme', next);
        } catch {
            // Keep the selection in memory.
        }
    }

    const actions = (
        <button type="button" aria-label={`Switch to ${next} theme`} onClick={toggleTheme}>
            {next === 'dark' ? <Moon /> : <Sun />}
        </button>
    );
    const layout = {
        home: { href: '/', title: 'LongLink Core' },
        logo: <Logo size={28} aria-hidden />,
        github,
        actions,
        className: theme,
        link: Link
    };
    return (
        <div data-theme={theme}>
            <Routes location={location}>
                <Route path="/" element={<LandingPage {...layout} />} />
                <Route
                    element={
                        <DocsLayout
                            {...layout}
                            navigation={navigationFor(guide)}
                            currentPath={pathname}
                            updated={guide?.updated}
                            edit={guide?.source && editPage(guide.source)}
                        >
                            <Outlet />
                        </DocsLayout>
                    }
                >
                    {routes.map(({ url, element }) => (
                        <Route key={url} path={url} element={element} />
                    ))}
                    <Route path="*" element={<h1>Page not found</h1>} />
                </Route>
            </Routes>
        </div>
    );
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter basename={base}>
        <MDXProvider components={components}>
            <App />
        </MDXProvider>
    </BrowserRouter>
);
