import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { CodeBlock, DocsTable } from '@xlonglink/core/docs';
import { guidePath } from './path';
import { views } from './views';
import { ViewSketch } from './view-sketch.jsx';

const files = import.meta.glob('./**/*.{md,mdx,jsx}', { base: './src', eager: true });
const guides = Object.entries(files)
    .filter(([, page]) => page.default)
    .map(([file, { default: Content, frontmatter }]) => {
        const source = file.replace(/^\.\//, '');
        const url = `/${guidePath(source)}`;
        const folder = source.includes('/') ? source.split('/')[0] : 'Guide';
        const title = url.split('/').pop().replaceAll('-', ' ') || 'Home';
        return {
            source: `src/${source}`,
            url,
            element: (
                <>
                    {frontmatter?.title && <h1>{frontmatter.title}</h1>}
                    <Content />
                </>
            ),
            title: title.charAt(0).toUpperCase() + title.slice(1),
            section: folder.charAt(0).toUpperCase() + folder.slice(1),
            ...frontmatter
        };
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url));

function Cards({ items }) {
    return (
        <div data-docs-unstyled className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-3">
            {items.map(({ title, url }) => (
                <Link
                    key={url}
                    to={url}
                    className="group flex min-h-24 flex-col justify-center gap-3 rounded-xl border border-border p-4 text-base font-medium text-foreground hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
                >
                    <ViewSketch url={url} />
                    <span className="flex items-center gap-3">
                        {title}
                        <ChevronRight aria-hidden size={16} className="ml-auto shrink-0 text-muted-foreground" />
                    </span>
                </Link>
            ))}
        </div>
    );
}

const groups = Map.groupBy(guides, (guide) => guide.section);
const sections = views.map((view) => {
    const children = view.title === 'Introduction' ? views.slice(1) : groups.get(view.group ?? view.title);
    return {
        ...view,
        source: 'views.ts',
        element: (
            <>
                <h1>{view.title}</h1>
                <Cards items={children} />
            </>
        )
    };
});
const categories = new Map(sections.slice(1).map((view) => [view.group ?? view.title, view]));
const navigation = [
    ...Array.from(groups.values())
        .flat()
        .filter((page) => !categories.has(page.section)),
    ...sections
];
export const routes = [...guides, ...sections];

export function navigationFor(guide) {
    const parent = categories.get(guide?.section);
    if (!parent) return navigation;
    return [
        { url: parent.url, title: `Back to ${parent.title}`, icon: ArrowLeft },
        ...groups.get(guide.section).map((page) => ({ ...page, section: parent.title, sectionIcon: parent.icon }))
    ];
}

const paths = new Set();
for (const guide of routes) {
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

/** Normalize static URLs and restore section links after navigation. */
export function useGuideLocation() {
    const location = useLocation();
    const pathname = location.pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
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
        document.getElementById(id)?.scrollIntoView();
    }, [pathname, location.hash]);
    return { ...location, pathname };
}
