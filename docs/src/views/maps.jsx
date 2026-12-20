import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { Map } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Maps', icon: Map, order: 8, group: 'Maps' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/components/arc-map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M30 84q75-47 150 0M47 91q58-33 116 0M64 71Q99-3 158 76" />
                            <Stroke
                                color="accent"
                                d="M45 76Q97-49 166 76M40 76a5 5 0 1 0 10 0 5 5 0 1 0-10 0M161 76a5 5 0 1 0 10 0 5 5 0 1 0-10 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                ArcMap
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/cluster-map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M37 18h136v74H37zM37 46l49-28M37 77l39-21 18 36M113 18l60 32m-21-32-39 74m23-44 37 23M53 58a5 5 0 1 0 10 0 5 5 0 1 0-10 0M73 37a4 4 0 1 0 8 0 4 4 0 1 0-8 0M138 72a6 6 0 1 0 12 0 6 6 0 1 0-12 0" />
                            <Stroke
                                color="accent"
                                d="M84 52a19 19 0 1 0 38 0 19 19 0 1 0-38 0M98 44h10l-7 8q10-2 7 6-4 5-11 1"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                ClusterMap
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M63 55a42 42 0 1 0 84 0 42 42 0 1 0-84 0M63 55h84M105 13c-34 25-34 59 0 84 34-25 34-59 0-84M72 30q33 14 66 0M72 80q33-14 66 0" />
                            <Stroke color="accent" d="M51 72q-12 19 56-10t50-28" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Map
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/map-controls">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M37 18h136v74H37zM37 46l49-28M37 77l39-21 18 36M113 18l60 32m-21-32-39 74m23-44 37 23M142 28h22v48h-22zM142 52h22" />
                            <Stroke color="accent" d="M147 40h12m-6-6v12m-6 18h12" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                MapControls
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/map-geojson">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M82 45l25-17 28-9-26 38z" />
                            <Stroke d="M51 34l31-19 25 13 28-9 24 18-9 32-32 24-18-10-25 8-25-19zM51 34l31 11 25-17M75 91l7-46 27 12 9 36m-9-36 26-38" />
                            <Stroke color="accent" d="M82 45l25-17 28-9-26 38z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                MapGeoJSON
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/marker-map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M79 85l11-9 15 3-6 6z" />
                            <Stroke d="M55 75l20-13m59-1 23 14M41 86h128M76 76q28 10 58 0" />
                            <Stroke
                                color="accent"
                                d="M105 77C96 63 78 48 78 35a27 27 0 0 1 54 0c0 13-18 28-27 42zM95 35a10 10 0 1 0 20 0 10 10 0 1 0-20 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                MarkerMap
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/route-map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M37 18h136v74H37zM37 46l49-28M37 77l39-21 18 36M113 18l60 32m-21-32-39 74m23-44 37 23" />
                            <Stroke
                                color="accent"
                                d="M54 73h45V42h27l26-13M44 73a5 5 0 1 0 10 0 5 5 0 1 0-10 0M152 28a5 5 0 1 0 10 0 5 5 0 1 0-10 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                RouteMap
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/street-map">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M43 59l30-17 7 12-37 19z" />
                            <Stroke d="M37 18h136v74H37zM37 46l49-28M37 77l39-21 18 36M113 18l60 32m-21-32-39 74m23-44 37 23M37 55l66-37M45 92l24-14 5 14M92 47l25 45M159 18l-38 74" />
                            <Stroke color="accent" d="M37 28l72 39 28-49M109 67l-9 25" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                StreetMap
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
