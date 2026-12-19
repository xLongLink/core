import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, Map } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Maps', icon: Map, order: 8, group: 'Maps' };

export const sketch = (
    <>
        <Stroke d="M34 35l44-13 48 15 45-14 6 60-48 15-52-15-45 13zM78 22l-1 61m49-46 3 61" />
        <Hatch d="M34 35l44-13-1 15-44 24zM99 90l20-23 9 4 1 27zM145 57l28-16 4 42-19 6z" />
        <Stroke d="M33 78l44-26 25 7 25-12m-50 5 14-25m38 49 23-16 21 5" />
        <path stroke="var(--primary)" strokeDasharray="4 5" strokeWidth="2" d="M52 80Q82 49 107 73T150 47" />
        <Stroke color="accent" fill={paper} d="M107 72C102 61 83 43 83 31a24 24 0 0 1 48 0c0 14-19 32-24 41z" />
        <circle cx="107" cy="31" r="9" stroke="var(--primary)" strokeWidth="2" />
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
