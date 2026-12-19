import { useLayoutEffect, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { DocsLayout } from '@xlonglink/core/docs';
import { Box } from '@xlonglink/core/ui/box';
import { components, navigation as routes, useGuideLocation } from './app/pages.jsx';
import { Logo } from '@xlonglink/core/react';
import { LandingPage } from './src/index.jsx';
import './app/style.css';
import { guideDates } from './build.ts' with { type: 'macro' };

const github = 'https://github.com/xLongLink/core';
const dates = guideDates();
const base = new URL(document.baseURI).pathname;
const groups = Map.groupBy(routes, (page) => page.section);
const views = groups.get('Views');
const categories = views.filter((view) => view.group);
const parents = new Map(categories.map((view) => [view.group, view]));
const navigation = [
    ...Array.from(groups)
        .filter(([section]) => section !== 'Views' && !parents.has(section))
        .flatMap(([, pages]) => pages),
    ...views
];

/** Show sibling guides when reading a category. */
function navigationFor(guide) {
    const parent = parents.get(guide?.section);
    if (!parent) return navigation;
    return [
        { url: parent.url, title: `Back to ${parent.title}`, icon: ArrowLeft },
        ...groups.get(guide.section).map((page) => ({ ...page, section: parent.title, sectionIcon: parent.icon }))
    ];
}

/** Keep live examples isolated from guide typography and rendering errors. */
function Preview({ title, children }) {
    return (
        <div data-docs-unstyled className="sketch-frame">
            <Box role="region" aria-label={`${title} preview`} padding={8} minHeight={160} overflow="auto" center>
                <ErrorBoundary fallback={<p role="alert">Unable to render example.</p>}>{children}</ErrorBoundary>
            </Box>
        </div>
    );
}

/** Open a guide in the local editor. */
async function openEditor(file) {
    try {
        const response = await fetch('/__open-in-editor', { method: 'POST', body: file });
        if (response.ok) return;
    } catch {
        // A disconnected dev server needs the same fallback.
    }
    window.alert(`Could not open the editor. Open docs/${file} manually.`);
}

/** Use the editor in development and GitHub in production. */
function editPage(file) {
    return process.env.NODE_ENV === 'development' ? () => openEditor(file) : `${github}/edit/main/docs/${file}`;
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
    useLayoutEffect(() => {
        const classes = document.documentElement.classList;
        classes.toggle('dark', theme === 'dark');
        classes.toggle('light', theme === 'light');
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
        link: Link
    };
    return (
        <Routes location={location}>
            <Route path="/" element={<LandingPage {...layout} />} />
            <Route
                element={
                    <DocsLayout
                        {...layout}
                        navigation={navigationFor(guide)}
                        currentPath={pathname}
                        updated={guide?.updated ?? dates[guide?.source]}
                        edit={guide?.source && editPage(guide.source)}
                    >
                        <ErrorBoundary key={pathname} fallback={<p role="alert">Unable to load guide.</p>}>
                            <Outlet context={guide?.group ? groups.get(guide.group) : categories} />
                        </ErrorBoundary>
                    </DocsLayout>
                }
            >
                {routes.map(({ url, element }) => (
                    <Route key={url} path={url} element={element} />
                ))}
                <Route path="*" element={<h1>Page not found</h1>} />
            </Route>
        </Routes>
    );
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter basename={base}>
        <MDXProvider components={{ ...components, Preview }}>
            <App />
        </MDXProvider>
    </BrowserRouter>
);
