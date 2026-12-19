import { ThemeProvider, useTheme } from 'next-themes';
import { ErrorBoundary } from 'react-error-boundary';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { DocsLayout } from '@xlonglink/core/docs';
import { Box } from '@xlonglink/core/ui/box';
import { components, createNavigation, useGuideLocation } from 'docs-starter/pages.jsx';
import { pages } from 'docs-starter/build.ts' with { type: 'macro' };
import { Logo } from '@xlonglink/core/react';
import { LandingPage } from './src/index.jsx';
import './app/style.css';

const routes = createNavigation(pages(), import.meta.glob('./src/**/*.{md,mdx}'), {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?nav' }),
    ...import.meta.glob('./src/**/*.jsx', { eager: true })
});
const github = 'https://github.com/xLongLink/core';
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

/** Share the site header between the landing page and guides. */
function App() {
    const location = useGuideLocation();
    const { pathname } = location;
    const guide = routes.find((item) => item.url === pathname);
    const { resolvedTheme, setTheme } = useTheme();
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    const actions = (
        <button type="button" aria-label={`Switch to ${next} theme`} onClick={() => setTheme(next)}>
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
                        updated={guide?.updated}
                        edit={guide && `${github}/edit/main/docs/${guide.source}`}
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
            <ThemeProvider attribute="class" storageKey="ll-theme">
                <App />
            </ThemeProvider>
        </MDXProvider>
    </BrowserRouter>
);
