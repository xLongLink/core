import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { Grid2X2 } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Layout', icon: Grid2X2, order: 3, group: 'Layouts' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/components/box">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M49 35l57 21v42L49 77z" />
                            <Stroke d="M49 35l55-22 57 20-55 23zM49 35v42l57 21 55-24V33M106 56v42" />
                            <Stroke color="accent" d="M68 28l56 21v18l12-5V44L80 23" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Box
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/card">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M52 92h114V26h6v72H52z" />
                            <Stroke d="M45 19h120v72H45zM96 38h53M96 49h37M60 68h88M60 78h59" />
                            <Stroke color="accent" d="M61 53l9-10 5 5 6-8 7 13z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Card
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/dialog">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M64 85h90V44h6v46H64z" />
                            <Stroke d="M32 16h146v80H32zM32 29h146M45 22h1m7 0h1M59 38h94v46H59zM70 50h37M70 59h57" />
                            <Stroke color="accent" d="M136 46l8 8m0-8-8 8M114 69h28v8h-28z" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Dialog
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/frame">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M47 45h116v21H47z" />
                            <Stroke d="M36 16h138v78H36zM36 36h138M36 75h138M48 25h30m54 60h13m8 0h9" />
                            <Stroke color="accent" d="M143 26h18m-9-7v13M49 84h32" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Frame
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/grid">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M87 20h37v30H87z" />
                            <Stroke d="M40 20h37v30H40zM87 20h37v30H87zM134 20h37v30h-37zM134 60h37v30h-37z" />
                            <Stroke color="accent" d="M40 60h84v30H40zM52 75h60m-54-6-6 6 6 6m48-12 6 6-6 6" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Grid
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/menu">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M114 58h43v24h-43z" />
                            <Stroke d="M39 16h132v78H39zM101 16v78M51 31h6m7 0h23M51 68h6m7 0h21M51 82h6m7 0h14M114 33h40m-40 13h30" />
                            <Stroke color="accent" d="M46 41h47v17H46zM55 50h24m5-4 4 4-4 4" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Menu
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/stack">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M40 37l65 24 65-24v7l-65 24-65-24z" />
                            <Stroke d="M105 12l65 25-65 24-65-24zM40 70l65 26 65-26" />
                            <Stroke color="accent" d="M40 53l65 26 65-26" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Stack
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/tabs">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M82 34h45v4H82z" />
                            <Stroke d="M36 37h138v55H36zM36 37V19h40v18m57 0V19h41v18M49 28h15m81 0h15M51 53h75M51 65h106M51 77h83" />
                            <Stroke color="accent" d="M82 37V14h45v23M94 25h21" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Tabs
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
