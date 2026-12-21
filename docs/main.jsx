import './style.css';
import { Logo } from '@xlonglink/core/brand';
import { docsComponents, useGuidePath } from '@xlonglink/core/docs';
import { Documentation } from '@xlonglink/core/layouts';
import { Router, ScrollToSection } from '@xlonglink/core/router';
import { Button, Icon } from '@xlonglink/core/ui';
import { ThemeProvider, useTheme } from 'next-themes';
import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import { pagePath } from './page-path';
import LandingPage from './src/index';

const files = import.meta.glob(['./src/**/*.{md,mdx,jsx}', '!./src/index.jsx']);
const metadata = {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?frontmatter', import: 'default' }),
    ...import.meta.glob(['./src/**/*.jsx', '!./src/index.jsx'], { eager: true, import: 'frontmatter' })
};
const pages = Object.entries(files)
    .map(([path, load]) => ({
        ...metadata[path],
        source: path.replace('./', ''),
        url: pagePath(path),
        Content: lazy(load)
    }))
    .toSorted(
        (left, right) => (left.order ?? Infinity) - (right.order ?? Infinity) || left.url.localeCompare(right.url)
    );
const { Views: views, ...sections } = Object.groupBy(pages, (page) => page.section);
const navigation = [];
const sidebars = new Map();
for (const [section, items] of Object.entries(sections)) {
    const view = views.find(({ group }) => group === section);
    if (view) {
        sidebars.set(section, [
            { url: view.url, title: `Back to ${view.title}`, icon: 'arrow-left' },
            ...items.map((item) => ({ ...item, section: view.title, sectionIcon: view.icon }))
        ]);
    } else {
        navigation.push(...items);
    }
}
navigation.push(...views);

function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    return (
        <Button variant="ghost" size="icon" aria-label={`Switch to ${next} theme`} onClick={() => setTheme(next)}>
            <Icon icon={next === 'dark' ? 'moon' : 'sun'} size="sm" />
        </Button>
    );
}

const layout = {
    home: { href: '/', title: 'LongLink Core' },
    logo: <Logo size={28} aria-hidden />,
    github: 'https://github.com/xLongLink/core',
    actions: <ThemeToggle />
};

function App() {
    const pathname = useGuidePath().toLowerCase();
    if (pathname === '/') {
        return (
            <>
                <ScrollToSection />
                <LandingPage {...layout} />
            </>
        );
    }

    const page = pages.find(({ url }) => url === pathname);
    const content = page && <page.Content components={docsComponents} />;
    return (
        <Documentation
            {...layout}
            navigation={sidebars.get(page?.section) ?? navigation}
            currentPath={page?.url}
            updated={page?.updated}
            edit={page && `${layout.github}/edit/main/docs/${page.source}`}
        >
            <Suspense fallback={<output>Loading guide…</output>}>
                <ScrollToSection />
                <h1>{page?.title ?? 'Page not found'}</h1>
                {page?.source.endsWith('.jsx') ? <div className="docs-view">{content}</div> : content}
            </Suspense>
        </Documentation>
    );
}

createRoot(document.querySelector('#root')).render(
    <Router>
        <ThemeProvider attribute="class" storageKey="ll-theme">
            <App />
        </ThemeProvider>
    </Router>
);
