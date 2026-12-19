import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, ListChecks } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Form', icon: ListChecks, order: 6, group: 'Forms' };

export const sketch = (
    <g transform="rotate(-5 105 55)">
        <Hatch d="M60 21h82v82H60z" />
        <Stroke fill={paper} d="M55 16h81v82H55z" />
        <Stroke fill={paper} d="M79 12h10c0-10 13-10 13 0h9v12H79z" />
        <Stroke d="M67 35h12v12H67zM67 55h12v12H67zM67 75h12v12H67zM89 41h34M89 61h26M89 81h14" />
        <Stroke color="accent" d="M68 39l6 5 10-13M68 59l6 5 10-13" />
        <Stroke fill={paper} d="M114 89l4-15 45-41 11 11-46 41zM118 74l10 11m28-45 10 11" />
        <Stroke color="accent" d="M124 79l37-34" />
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
