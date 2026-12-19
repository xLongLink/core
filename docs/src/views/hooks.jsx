import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, Webhook } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Hooks', icon: Webhook, order: 2, group: 'Hooks' };

export const sketch = (
    <>
        <Stroke d="M59 57C48 25 84 9 109 21l-9-11m9 11-14 3M151 49c13 32-19 53-49 42l10 10m-10-10 14-4" />
        <Hatch d="M44 66h29v21H44zM138 27h29v21h-29z" />
        <Stroke fill={paper} d="M40 61h29v21H40zM134 22h29v21h-29z" />
        <Stroke d="M48 71h13m81-39h13M69 71h12l9-9m44-30h-9l-8 10" />
        <Stroke
            color="accent"
            d="M94 39c-13 0-6 14-15 16 10 1 3 16 15 16m21-32c14 0 6 14 16 16-10 1-3 16-16 16m-5-32-11 32"
        />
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
