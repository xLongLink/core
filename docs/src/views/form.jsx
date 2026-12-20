import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { ListChecks } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Form', icon: ListChecks, order: 6, group: 'Forms' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/components/checkbox">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M87 34h75v6H87z" />
                            <Stroke d="M45 24h26v26H45zM45 63h26v26H45zM87 37h75m-75 39h55" />
                            <Stroke color="accent" d="M50 34l10 10 19-26" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Checkbox
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/combobox">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M46 97h130V56h5v46H46z" />
                            <Stroke d="M39 14h132v30H39zM141 26l7 7 7-7M39 50h132v46H39zM55 64h63M55 82h82" />
                            <Stroke
                                color="accent"
                                d="M51 27a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6M79 21v16M142 63l5 5 10-11"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Combobox
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/field">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M40 21h57v8H40z" />
                            <Stroke d="M39 40h132v33H39zM50 56h43M40 85h73" />
                            <Stroke color="accent" d="M99 47v18m-4-18h8m-8 18h8M111 19v13m-6-10 12 7m-12 0 12-7" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Field
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/filters">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M39 19h132l-20 17H60z" />
                            <Stroke d="M39 19h132l-54 46v22l-24 9V65zM60 37h90" />
                            <Stroke color="accent" d="M78 49h54M94 65h23" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Filters
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/form">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M61 101h95V18h6v87H61z" />
                            <Stroke d="M54 10h102v90H54zM67 23h30M67 31h76v15H67zM67 55h24M67 63h76v13H67z" />
                            <Stroke color="accent" d="M109 84h34v9h-34zM75 35v7" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Form
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/input">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M39 75h141v5H39z" />
                            <Stroke d="M34 36h142v38H34zM51 61l7-14 7 14m-11-5h8m10-9v14m0-6q12-11 12 0t-12 0" />
                            <Stroke color="accent" d="M94 43v24m-5-24h10M89 67h10" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Input
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/radio-group">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M82 52h63v6H82z" />
                            <Stroke d="M47 25a10 10 0 1 0 20 0 10 10 0 1 0-20 0M47 85a10 10 0 1 0 20 0 10 10 0 1 0-20 0M82 25h76M82 55h63M82 85h72" />
                            <Stroke
                                color="accent"
                                d="M46 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0M53 55a4 4 0 1 0 8 0 4 4 0 1 0-8 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                RadioGroup
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/select">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M44 39h130v4H44z" />
                            <Stroke d="M39 12h132v26H39zM53 25h52M39 44h132v54H39zM53 56h61M53 86h45" />
                            <Stroke color="accent" d="M143 22l7 7 7-7M53 71h76m13 0 5 5 10-11" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Select
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/slider">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M74 51h62v8H74z" />
                            <Stroke d="M28 55h35m84 0h35M29 78v6m38-6v6m38-6v6m38-6v6m38-6v6M58 30l5 5 5-5m74 0 5 5 5-5" />
                            <Stroke
                                color="accent"
                                d="M52 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0M136 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Slider
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/switch">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M75 37h39q-15 18 0 36H75a18 18 0 0 1 0-36z" />
                            <Stroke d="M75 30h60a25 25 0 0 1 0 50H75a25 25 0 0 1 0-50z" />
                            <Stroke color="accent" d="M117 55a18 18 0 1 0 36 0 18 18 0 1 0-36 0M125 55l7 7 12-14" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Switch
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/components/textarea">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M44 92h128V25h5v72H44z" />
                            <Stroke d="M38 19h134v72H38zM52 36h102M52 50h89M52 64h55M151 85l14-14m-6 14 6-6" />
                            <Stroke color="accent" d="M114 57v15m-4-15h8m-8 15h8" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Textarea
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
