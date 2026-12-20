import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { ChartColumn } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Charts', icon: ChartColumn, order: 7, group: 'Charts' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/components/area-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M41 72Q67 22 90 45T130 46L169 19V90H41z" />
                            <Stroke d="M40 16v74h134M34 35h6m-6 27h6" />
                            <Stroke color="accent" d="M41 72Q67 22 90 45T130 46L169 19" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                AreaChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/bar-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M51 60h18v30H51zM116 46h18v44h-18z" />
                            <Stroke d="M40 16v74h134M34 35h6m-6 27h6M51 90V60h18v30m47 0V46h18v44" />
                            <Stroke color="accent" d="M83 90V32h18v58m47 0V16h18v74" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                BarChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/chart-legend">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M48 76h17v16H48z" />
                            <Stroke d="M82 26h73M82 55h53M82 84h67M48 76h17v16H48z" />
                            <Stroke color="accent" d="M48 26a9 9 0 1 0 18 0 9 9 0 1 0-18 0M49 55l8-9 9 9-9 9z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                ChartLegend
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/line-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M40 16v74h134M34 35h6m-6 27h6M43 71l36-14 31 18 52-28" />
                            <Stroke
                                color="accent"
                                d="M44 56l33-25 36 20 50-35M73 31a4 4 0 1 0 8 0 4 4 0 1 0-8 0M109 51a4 4 0 1 0 8 0 4 4 0 1 0-8 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                LineChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/pie-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M101 57 72 84a40 40 0 0 1 29-67z" />
                            <Stroke d="M101 17a40 40 0 1 0 40 40h-40zM101 57 72 84" />
                            <Stroke color="accent" d="M110 9a40 40 0 0 1 40 40h-40z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                PieChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/radar-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M105 21l24 29-1 39-36-13-24-30z" />
                            <Stroke d="M105 9l46 34-18 54H77L59 43zM105 9v48L59 43m92 0-46 14-28 40m28-40 28 40M105 33l23 17-9 27H91l-9-27z" />
                            <Stroke color="accent" d="M105 21l24 29-1 39-36-13-24-30z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                RadarChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/radial-bar-chart">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M105 12a43 43 0 1 1-43 43h6a37 37 0 1 0 37-37z" />
                            <Stroke d="M105 12a43 43 0 1 1-43 43M105 42a13 13 0 0 1 13 13M105 8v38" />
                            <Stroke color="accent" d="M105 27a28 28 0 1 1-20 48m20-43a23 23 0 1 1-16 39" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                RadialBarChart
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/sankey">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M56 29c54 0 44-19 98-19v36c-54 0-44 16-98 16z" />
                            <Stroke d="M42 29h14v53H42zM154 10h14v36h-14zM154 76h14v22h-14zM56 29c54 0 44-19 98-19M56 82c54 0 44 16 98 16" />
                            <Stroke color="accent" d="M56 62c54 0 44 14 98 14M56 68c54 0 44 14 98 14" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Sankey
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
