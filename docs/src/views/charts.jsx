import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Stack } from '@xlonglink/core/ui/stack';
import { ChevronRight, ChartColumn } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';

export const frontmatter = { title: 'Charts', icon: ChartColumn, order: 7, group: 'Charts' };

export const sketch = (
    <>
        <Stroke d="M39 18v73h137M53 91V68h17v23m44 0V53h17v38" />
        <Hatch d="M83 90V46h17v44zM144 90V32h17v58z" />
        <Stroke color="accent" d="M51 54l38-25 30 10 42-26m-15 1 15-1-5 13" />
        <Stroke d="M33 34h6m-6 19h6m-6 19h6M61 91v5m30-5v5m31-5v5m30-5v5" />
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
