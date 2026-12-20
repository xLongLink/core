import { Hatch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Webhook } from 'lucide-react';
import { ViewCard } from '../../view-card.jsx';

export const frontmatter = { title: 'Hooks', icon: Webhook, order: 2, group: 'Hooks' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <ViewCard to="/hooks/use-confirm" title="useConfirm">
                <Hatch d="M60 61h32v18H60z" />
                <Stroke d="M42 22h126v68H42zM56 36h62M56 47h93M103 61h49v18h-49z" />
                <Stroke color="accent" d="M120 69l6 6 12-13" />
            </ViewCard>
            <ViewCard to="/hooks/use-table" title="useTable">
                <Hatch d="M52 23h106v20H52z" />
                <Stroke d="M52 23h106v64H52zM52 43h106M52 65h106M87 23v64m34-64v64" />
                <Stroke
                    color="accent"
                    d="M40 22c-15 0 0 33-16 33 16 0 1 32 16 32M170 22c15 0 0 33 16 33-16 0-1 32-16 32"
                />
            </ViewCard>
        </Grid>
    );
}
