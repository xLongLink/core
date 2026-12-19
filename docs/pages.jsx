import { lazy, Suspense, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { CodeBlock, DocsTable } from '@xlonglink/core/docs';
import { guidePath } from './path';

const guides = import.meta.glob('./**/*.{md,mdx}', { base: './src' });
const files = {
    ...import.meta.glob('./**/*.{md,mdx}', { base: './src', eager: true, query: '?navigation' }),
    ...import.meta.glob('./**/*.jsx', { base: './src', eager: true })
};
export const navigation = Object.entries(files)
    .filter(([, page]) => page.default)
    .map(([file, page]) => {
        const { frontmatter, sketch } = page;
        const Content = guides[file] ? lazy(guides[file]) : page.default;
        const source = file.replace(/^\.\//, '');
        const url = `/${guidePath(source)}`;
        const folder = source.includes('/') ? source.split('/')[0] : 'Guide';
        const title = url.split('/').pop().replaceAll('-', ' ') || 'Home';
        return {
            source: `src/${source}`,
            sketch,
            url,
            element: (
                <Suspense fallback={<span role="status">Loading guide…</span>}>
                    {frontmatter?.title && <h1>{frontmatter.title}</h1>}
                    <Content />
                    <SectionLink />
                </Suspense>
            ),
            title: title.charAt(0).toUpperCase() + title.slice(1),
            section: folder.charAt(0).toUpperCase() + folder.slice(1),
            ...frontmatter
        };
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url));

const paths = new Set();
for (const guide of navigation) {
    if (paths.has(guide.url)) throw new Error(`Duplicate guide: ${guide.url}`);
    paths.add(guide.url);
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
