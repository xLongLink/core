import './style.css';
import { Logo } from '@xlonglink/core/brand';
import { CodeBlock, DocsTable, DocsTabs } from '@xlonglink/core/docs';
import { Documentation } from '@xlonglink/core/layouts';
import { Button, Icon } from '@xlonglink/core/ui';
import { ThemeProvider, useTheme } from 'next-themes';
import { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, useLocation } from 'react-router';

import LandingPage from './src/index';

function GuideLink({ href, children, ...props }) {
    return href?.startsWith('/') && !href.startsWith('//') ? (
        <Link to={href} {...props}>
            {children}
        </Link>
    ) : (
        <a href={href} {...props}>
            {children}
        </a>
    );
}

const components = { a: GuideLink, pre: CodeBlock, table: DocsTable, DocsTabs };
const files = import.meta.glob(['./src/**/*.{md,mdx,jsx}', '!./src/index.jsx']);
const metadata = {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?frontmatter', import: 'default' }),
    ...import.meta.glob(['./src/**/*.jsx', '!./src/index.jsx'], { eager: true, import: 'frontmatter' })
};
const pages = Object.entries(files)
    .map(([path, load]) => ({
        ...metadata[path],
        source: path.replace('./', ''),
        url: path.replace('./src', '').replace(/(?:\/index)?\.(?:mdx?|jsx)$/u, ''),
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
    actions: <ThemeToggle />,
    link: Link
};

/** Scroll after lazy content has mounted. */
function ScrollToSection({ children }) {
    const location = useLocation();
    useEffect(() => {
        if (!location.hash) {
            window.scrollTo(0, 0);
            return;
        }
        let id = location.hash.slice(1);
        try {
            id = decodeURIComponent(id);
        } catch {
            // Keep malformed fragments as literal IDs.
        }
        document.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView();
    }, [location]);
    return children;
}

function App() {
    const location = useLocation();
    const pathname = location.pathname.toLowerCase().replace(/\/index\.html$|\.html$|\/+$/u, '') || '/';
    if (pathname === '/') {
        return (
            <ScrollToSection>
                <LandingPage {...layout} />
            </ScrollToSection>
        );
    }

    const page = pages.find(({ url }) => url === pathname);
    const content = page && <page.Content components={components} />;
    return (
        <Documentation
            {...layout}
            navigation={sidebars.get(page?.section) ?? navigation}
            currentPath={pathname}
            updated={page?.updated}
            edit={page && `${layout.github}/edit/main/docs/${page.source}`}
        >
            <Suspense fallback={<output>Loading guide…</output>}>
                <ScrollToSection>
                    <h1>{page?.title ?? 'Page not found'}</h1>
                    {page?.source.endsWith('.jsx') ? <div className="docs-view">{content}</div> : content}
                </ScrollToSection>
            </Suspense>
        </Documentation>
    );
}

createRoot(document.querySelector('#root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <ThemeProvider attribute="class" storageKey="ll-theme">
            <App />
        </ThemeProvider>
    </BrowserRouter>
);
