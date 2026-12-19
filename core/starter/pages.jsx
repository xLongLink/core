import { lazy, Suspense, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { CodeBlock, DocsTable } from '@xlonglink/core/docs';

export function createNavigation(pages, guides, metadata) {
    return pages
        .filter(({ source }) => !source.endsWith('.jsx') || metadata[`./${source}`].default)
        .map(({ source, url }) => {
            const path = `./${source}`;
            const { frontmatter, default: Page, ...exports } = metadata[path];
            const Content = Page ?? lazy(guides[path]);
            const folder = source.match(/^src\/([^/]+)\//)?.[1] ?? 'Guide';
            const title = url.split('/').pop().replaceAll('-', ' ') || 'Home';
            return {
                source,
                ...exports,
                url,
                element: (
                    <Suspense fallback={<span role="status">Loading guide…</span>}>
                        {frontmatter?.title && <h1>{frontmatter.title}</h1>}
                        {source.endsWith('.jsx') ? (
                            <div className="docs-view">
                                <Content />
                            </div>
                        ) : (
                            <Content />
                        )}
                        <SectionLink />
                    </Suspense>
                ),
                title: title.charAt(0).toUpperCase() + title.slice(1),
                section: folder.charAt(0).toUpperCase() + folder.slice(1),
                ...frontmatter
            };
        })
        .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url));
}

/** Keep internal guide links under the router's base path. */
function GuideLink({ href, ...props }) {
    return href?.startsWith('/') && !href.startsWith('//') ? (
        <Link to={href} {...props} />
    ) : (
        <a href={href} {...props} />
    );
}

export const components = { a: GuideLink, pre: CodeBlock, table: DocsTable };

/** Scroll only once the requested guide's headings have mounted. */
function SectionLink() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) return;
        let id = hash.slice(1);
        try {
            id = decodeURIComponent(id);
        } catch {
            // Keep malformed fragments as literal IDs.
        }
        document.getElementById(id)?.scrollIntoView();
    }, [pathname, hash]);
    return null;
}

/** Normalize static URLs for React Router. */
export function useGuideLocation() {
    const location = useLocation();
    const pathname = location.pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
    useEffect(() => {
        if (!location.hash) window.scrollTo(0, 0);
    }, [pathname, location.hash]);
    return { ...location, pathname };
}
