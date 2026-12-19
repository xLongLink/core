import { Sketch } from '@xlonglink/core/react';
import { ChevronRight, PanelsTopLeft } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Introduction', icon: PanelsTopLeft, order: 1 };

/** Show the current view's child pages. */
export default function Cards() {
    const items = useOutletContext();
    return (
        <div data-docs-unstyled className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-3">
            {items.map(({ title, url, sketch }) => (
                <Link
                    key={url}
                    to={url}
                    className="group flex min-h-24 flex-col justify-center gap-3 rounded-xl border border-border p-4 text-base font-medium text-foreground hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
                >
                    {sketch && (
                        <Sketch viewBox="0 0 210 110" aria-hidden className="h-28 w-full">
                            {sketch}
                        </Sketch>
                    )}
                    <span className="flex items-center gap-3">
                        {title}
                        <ChevronRight aria-hidden size={16} className="ml-auto shrink-0 text-muted-foreground" />
                    </span>
                </Link>
            ))}
        </div>
    );
}
