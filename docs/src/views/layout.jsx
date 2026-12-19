import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, Grid2X2 } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Layout', icon: Grid2X2, order: 3, group: 'Layouts' };

export const sketch = (
    <g transform="rotate(-4 105 55)">
        <Hatch d="M45 23h131v77H45z" />
        <Stroke fill={paper} d="M39 16h131v77H39z" />
        <Stroke d="M39 32h131M47 24h1m6 0h1m6 0h1M75 32v61M85 42h32v41H85zM126 42h34v17h-34z" />
        <Hatch d="M126 66h34v17h-34z" />
        <Stroke color="accent" d="M48 42h18v41H48zM52 50h10m-10 7h7m-7 7h9" />
    </g>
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
