import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, MousePointerClick } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Action', icon: MousePointerClick, order: 4, group: 'Actions' };

export const sketch = (
    <>
        <Hatch d="M50 39h109v39H50z" />
        <Stroke fill={paper} d="M44 32h108v39H44z" />
        <Stroke d="M62 52h34m-10-10 11 10-11 10M33 47l-11-2m16-18-12-11m29 6-2-12" />
        <Stroke color="accent" fill={paper} d="M115 51l13 44 8-15 17 18 9-9-18-17 16-6z" />
        <Stroke color="accent" d="M111 40l-4-12m14 13 7-12m-22 26-6 3m5-12-9-5" />
    </>
);

/** Show the current view's child pages. */
export default function Cards() {
    const items = useOutletContext();
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            {items.map(({ title, url, sketch }) => (
                <Link
                    key={url}
                    to={url}
                    className="flex min-h-24 min-w-0 flex-col justify-center gap-3 rounded-xl border border-border p-4 text-base font-medium text-foreground hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
                >
                    {sketch && (
                        <Sketch viewBox="0 0 210 110" aria-hidden className="h-28 w-full">
                            {sketch}
                        </Sketch>
                    )}
                    <Stack direction="horizontal" align="center" justify="between">
                        {title}
                        <ChevronRight aria-hidden size={16} className="shrink-0 text-muted-foreground" />
                    </Stack>
                </Link>
            ))}
        </Grid>
    );
}
