import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, Monitor } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Display', icon: Monitor, order: 5, group: 'Display' };

export const sketch = (
    <>
        <g transform="rotate(-10 95 54)">
            <Hatch d="M43 18h103v70H43z" />
        </g>
        <g transform="rotate(5 110 55)">
            <Stroke fill={paper} d="M57 17h109v78H57z" />
            <Stroke d="M65 25h93v52H65zM66 69l25-25 33 33m-14-14 17-16 31 28M66 86h37" />
            <Hatch d="M66 70l25-26 33 33H66z" />
            <circle cx="137" cy="37" r="7" stroke="var(--primary)" strokeWidth="2" />
            <Stroke color="accent" d="M134 86h17m-5-5 5 5-5 4" />
        </g>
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
