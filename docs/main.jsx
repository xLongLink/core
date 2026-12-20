import { ThemeProvider, useTheme } from 'next-themes';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, useLocation } from 'react-router';
import { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft } from 'lucide-react';
import { CodeBlock, DocsLayout, DocsTable, Preview } from '@xlonglink/core/docs';
import { Button, Icon } from '@xlonglink/core/ui';
import { routes } from './build.ts' with { type: 'macro' };
import { Logo } from '@xlonglink/core/brand';
import { LandingPage } from './src/index.jsx';
import './style.css';

const guides = import.meta.glob('./src/**/*.{md,mdx}');
const files = import.meta.glob('./src/**/*.jsx', { eager: true });
const pages = routes()
    .map(({ url, source, frontmatter }) => {
        const path = `./${source}`;
        const view = files[path];
        const Content = view?.default ?? lazy(guides[path]);
        const folder = source.match(/^src\/([^/]+)\//)?.[1] ?? 'Guide';
        return {
            url,
            source,
            section: folder.charAt(0).toUpperCase() + folder.slice(1),
            ...(view?.frontmatter ?? frontmatter),
            element: view ? (
                <div className="docs-view">
                    <Content />
                </div>
            ) : (
                <Content />
            )
        };
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url));
const { Views: views, ...sections } = Object.groupBy(pages, (page) => page.section);
const navigation = Object.entries(sections)
    .filter(([section]) => !views.some((view) => view.group === section))
    .flatMap(([, items]) => items);
navigation.push(...views);

function GuideLink({ href, ...props }) {
    return href?.startsWith('/') && !href.startsWith('//') ? (
        <Link to={href} {...props} />
    ) : (
        <a href={href} {...props}>
            {props.children}
        </a>
    );
}

const components = { a: GuideLink, pre: CodeBlock, table: DocsTable, Preview };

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

/** Wait for lazy guide headings before scrolling to a fragment. */
function ScrollToSection() {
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
    return null;
}

function App() {
    const location = useLocation();
    const pathname = location.pathname.toLowerCase().replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
    if (pathname === '/') {
        return (
            <>
                <LandingPage {...layout} />
                <ScrollToSection />
            </>
        );
    }

    const page = pages.find(({ url }) => url === pathname);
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
            <Suspense key={pathname} fallback={<span role="status">Loading guide…</span>}>
                <h1>{page?.title ?? 'Page not found'}</h1>
                {page?.element}
                <ScrollToSection />
            </Suspense>
        </DocsLayout>
    );
}

createRoot(document.querySelector('#root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <MDXProvider components={components}>
            <ThemeProvider attribute="class" storageKey="ll-theme">
                <App />
            </ThemeProvider>
        </MDXProvider>
    </BrowserRouter>
);
