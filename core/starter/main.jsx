import '@xlonglink/core/styles.css';
import { CodeBlock, DocsTable, DocsTabs } from '@xlonglink/core/docs';
import { Documentation } from '@xlonglink/core/layouts';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, useLocation } from 'react-router';

import pages from './build' with { type: 'macro' };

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
const files = import.meta.glob('./src/**/*.{md,mdx,jsx}', { eager: true });
const navigation = pages()
    .filter(({ source }) => files[`./${source}`].default)
    .map(({ url, source }) => {
        const { default: Content, frontmatter } = files[`./${source}`];
        const folder = source.match(/^src\/(?<folder>[^/]+)\//u)?.groups.folder ?? 'Guide';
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
                        <Content components={components} />
                    )}
                </>
            )
        };
    })
    .toSorted(
        (left, right) => (left.order ?? Infinity) - (right.order ?? Infinity) || left.url.localeCompare(right.url)
    );

function App() {
    const { pathname, hash } = useLocation();
    const path = pathname.replace(/\/index\.html$|\.html$|\/+$/u, '') || '/';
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
        document.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView();
    }, [path, hash]);

    return (
        <Documentation navigation={navigation} currentPath={path} link={Link}>
            {page?.element ?? <h1>Page not found</h1>}
        </Documentation>
    );
}

createRoot(document.querySelector('#root')).render(
    <BrowserRouter basename={new URL(document.baseURI).pathname}>
        <App />
    </BrowserRouter>
);
