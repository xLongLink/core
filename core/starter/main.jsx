import { createRoot } from 'react-dom/client';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router';
import { DocsLayout } from '@xlonglink/core/docs';
import '@xlonglink/core/docs/styles.css';
import { components, createNavigation, useGuideLocation } from './pages.jsx';
import { pages } from './build.ts' with { type: 'macro' };

const navigation = createNavigation(pages(), import.meta.glob('./src/**/*.{md,mdx}'), {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?nav' }),
    ...import.meta.glob('./src/**/*.jsx', { eager: true })
});

function App() {
    const location = useGuideLocation();
    return (
        <Routes location={location}>
            <Route
                element={
                    <DocsLayout navigation={navigation} currentPath={location.pathname} link={Link}>
                        <Outlet />
                    </DocsLayout>
                }
            >
                {navigation.map(({ url, element }) => (
                    <Route key={url} path={url} element={element} />
                ))}
                <Route path="*" element={<h1>Page not found</h1>} />
            </Route>
        </Routes>
    );
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <MDXProvider components={components}>
            <App />
        </MDXProvider>
    </BrowserRouter>
);
