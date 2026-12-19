import { Link } from 'react-router';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { navigation as guides } from './pages.jsx';
import { views } from './views';
import { ViewSketch } from './view-sketch.jsx';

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
if (new Set(routes.map(({ url }) => url)).size !== routes.length) throw new Error('Duplicate Views route');

export function navigationFor(guide) {
    const parent = categories.get(guide?.section);
    if (!parent) return navigation;
    return [
        { url: parent.url, title: `Back to ${parent.title}`, icon: ArrowLeft },
        ...groups.get(guide.section).map((page) => ({ ...page, section: parent.title, sectionIcon: parent.icon }))
    ];
}
