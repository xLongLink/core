import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter, Link, useLocation } from 'react-router';
import { CodeBlock, DocsLayout, DocsTable, Preview } from '@xlonglink/core/docs';
import '@xlonglink/core/docs/styles.css';
import { pages } from './build.ts' with { type: 'macro' };

const files = import.meta.glob('./src/**/*.{md,mdx,jsx}', { eager: true });
const navigation = pages()
    .filter(({ source }) => files[`./${source}`].default)
    .map(({ url, source }) => {
        const { default: Content, frontmatter } = files[`./${source}`];
        const folder = source.match(/^src\/([^/]+)\//)?.[1] ?? 'Guide';
        const title = url.split('/').pop().replaceAll('-', ' ') || 'Home';
        return {
            url,
            title: title.charAt(0).toUpperCase() + title.slice(1),
            section: folder.charAt(0).toUpperCase() + folder.slice(1),
            ...frontmatter,
            element: (
                <>
                    {frontmatter?.title && <h1>{frontmatter.title}</h1>}
                    {source.endsWith('.jsx') ? (
                        <div className="docs-view">
                            <Content />
                        </div>
                    ) : (
                        <Content />
                    )}
                </>
            )
        };
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url));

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

function App() {
    const { pathname, hash } = useLocation();
    const path = pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
    const page = navigation.find(({ url }) => url === path);
    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }
        let id = hash.slice(1);
        try {
            id = decodeURIComponent(id);
        } catch {
            // Keep malformed fragments as literal IDs.
        }
        document.getElementById(id)?.scrollIntoView();
    }, [path, hash]);

    return (
        <DocsLayout navigation={navigation} currentPath={path} link={Link}>
            {page?.element ?? <h1>Page not found</h1>}
        </DocsLayout>
    );
}

createRoot(document.querySelector('#root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <MDXProvider components={components}>
            <App />
        </MDXProvider>
    </BrowserRouter>
);
