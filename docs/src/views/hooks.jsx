import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { Webhook } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Hooks', icon: Webhook, order: 2, group: 'Hooks' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/hooks/use-confirm">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M60 61h32v18H60z" />
                            <Stroke d="M42 22h126v68H42zM56 36h62M56 47h93M103 61h49v18h-49z" />
                            <Stroke color="accent" d="M120 69l6 6 12-13" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                useConfirm
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/hooks/use-table">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M52 23h106v20H52z" />
                            <Stroke d="M52 23h106v64H52zM52 43h106M52 65h106M87 23v64m34-64v64" />
                            <Stroke
                                color="accent"
                                d="M40 22c-15 0 0 33-16 33 16 0 1 32 16 32M170 22c15 0 0 33 16 33-16 0-1 32-16 32"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                useTable
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
