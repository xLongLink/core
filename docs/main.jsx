import { ThemeProvider, useTheme } from 'next-themes';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link } from 'react-router';
import { createRoot } from 'react-dom/client';
import { ArrowLeft } from 'lucide-react';
import { DocsLayout } from '@xlonglink/core/docs';
import { Button } from '@xlonglink/core/ui/button';
import { Icon } from '@xlonglink/core/ui/icon';
import { components, createNavigation, useGuideLocation } from 'docs-starter/pages.jsx';
import { pages } from 'docs-starter/build.ts' with { type: 'macro' };
import { Logo } from '@xlonglink/core/brand';
import { LandingPage } from './src/index.jsx';
import './style.css';

const routes = createNavigation(pages(), import.meta.glob('./src/**/*.{md,mdx}'), {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?nav' }),
    ...import.meta.glob('./src/**/*.jsx', { eager: true })
});
const { Views: views, ...sections } = Object.groupBy(routes, (page) => page.section);
const navigation = [];
for (const [section, pages] of Object.entries(sections)) {
    if (!views.some((view) => view.group === section)) navigation.push(...pages);
}
navigation.push(...views);

const layout = {
    home: { href: '/', title: 'LongLink Core' },
    logo: <Logo size={28} aria-hidden />,
    github: 'https://github.com/xLongLink/core',
    actions: <ThemeToggle />,
    link: Link
};

function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    return (
        <Button variant="ghost" size="icon" aria-label={`Switch to ${next} theme`} onClick={() => setTheme(next)}>
            <Icon icon={next === 'dark' ? 'moon' : 'sun'} size="sm" />
        </Button>
    );
}

function App() {
    const pathname = useGuideLocation().pathname.toLowerCase();
    if (pathname === '/') return <LandingPage {...layout} />;

    const page = routes.find(({ url }) => url === pathname);
    const view = page && views.find(({ group }) => group === page.section);
    const sidebar = view
        ? [
              { url: view.url, title: `Back to ${view.title}`, icon: ArrowLeft },
              ...sections[view.group].map((item) => ({ ...item, section: view.title, sectionIcon: view.icon }))
          ]
        : navigation;

    return (
        <DocsLayout
            {...layout}
            navigation={sidebar}
            currentPath={pathname}
            updated={page?.updated}
            edit={page && `${layout.github}/edit/main/docs/${page.source}`}
        >
            {page?.element ?? <h1>Page not found</h1>}
        </DocsLayout>
    );
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <MDXProvider components={components}>
            <ThemeProvider attribute="class" storageKey="ll-theme">
                <App />
            </ThemeProvider>
        </MDXProvider>
    </BrowserRouter>
);
