import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { MousePointerClick } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Action', icon: MousePointerClick, order: 4, group: 'Actions' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/components/button">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M48 74h112l6-5-3 12H53z" />
                            <Stroke d="M53 32h104q9 0 9 9v25q0 9-9 9H53q-9 0-9-9V41q0-9 9-9zM90 54h51" />
                            <Stroke color="accent" d="M61 54h17m-9-9v18M155 22l7-11m4 17 14-7" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Button
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/button-group">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M34 78h150v6H34z" />
                            <Stroke d="M29 33h152v44H29zM79 33v44m51-44v44M62 46l-11 9 11 9m87-18 11 9-11 9" />
                            <Stroke color="accent" d="M92 55h25m-13-12v24" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                ButtonGroup
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/dropdown">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M153 47h6v56H65v-3h88z" />
                            <Stroke d="M58 10h94v24H58zM69 22h37M58 41h94v59H58zM71 53h55M71 89h37" />
                            <Stroke color="accent" d="M130 19l6 6 6-6M71 71h42m16 0 4 4 8-9" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Dropdown
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/link">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M44 82q14 15 29 3L97 64 75 91Q56 106 44 82z" />
                            <Stroke d="M94 41l-14-1Q68 39 60 48L45 63c-19 21 10 46 30 28l22-21q7-7 5-14M116 69l14 1q12 1 20-8l15-15c19-21-10-46-30-28l-22 21q-7 7-5 14" />
                            <Stroke color="accent" d="M80 75l50-40M73 29l-7-12m22 9V11m48 70 7 12m-22-9v15" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Link
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/pagination">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M93 75h31v5H93z" />
                            <Stroke d="M39 46l-10 9 10 9M171 46l10 9-10 9M50 39h30v32H50zM130 39h30v32h-30zM61 51l5-4v16m-4 0h8m70-13q12-7 10 1l-5 4q11 2 3 8h-9" />
                            <Stroke color="accent" d="M89 36h32v38H89zM99 50q4-8 10-2t-9 15h12" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Pagination
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
