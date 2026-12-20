import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/drawing';
import { Card } from '@xlonglink/core/ui/card';
import { Grid } from '@xlonglink/core/ui/grid';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { PanelsTopLeft } from 'lucide-react';
import { Link } from 'react-router';

export const frontmatter = { title: 'Introduction', icon: PanelsTopLeft, order: 1 };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <Link to="/views/hooks">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M59 57C48 25 84 9 109 21l-9-11m9 11-14 3M151 49c13 32-19 53-49 42l10 10m-10-10 14-4" />
                            <Hatch d="M44 66h29v21H44zM138 27h29v21h-29z" />
                            <Stroke fill={paper} d="M40 61h29v21H40zM134 22h29v21h-29z" />
                            <Stroke d="M48 71h13m81-39h13M69 71h12l9-9m44-30h-9l-8 10" />
                            <Stroke
                                color="accent"
                                d="M94 39c-13 0-6 14-15 16 10 1 3 16 15 16m21-32c14 0 6 14 16 16-10 1-3 16-16 16m-5-32-11 32"
                            />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Hooks
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/views/layout">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <g transform="rotate(-4 105 55)">
                                <Hatch d="M45 23h131v77H45z" />
                                <Stroke fill={paper} d="M39 16h131v77H39z" />
                                <Stroke d="M39 32h131M47 24h1m6 0h1m6 0h1M75 32v61M85 42h32v41H85zM126 42h34v17h-34z" />
                                <Hatch d="M126 66h34v17h-34z" />
                                <Stroke color="accent" d="M48 42h18v41H48zM52 50h10m-10 7h7m-7 7h9" />
                            </g>
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Layout
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/views/action">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Hatch d="M50 39h109v39H50z" />
                            <Stroke fill={paper} d="M44 32h108v39H44z" />
                            <Stroke d="M62 52h34m-10-10 11 10-11 10M33 47l-11-2m16-18-12-11m29 6-2-12" />
                            <Stroke color="accent" fill={paper} d="M115 51l13 44 8-15 17 18 9-9-18-17 16-6z" />
                            <Stroke color="accent" d="M111 40l-4-12m14 13 7-12m-22 26-6 3m5-12-9-5" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Action
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/views/display">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <g transform="rotate(-10 95 54)">
                                <Hatch d="M43 18h103v70H43z" />
                            </g>
                            <g transform="rotate(5 110 55)">
                                <Stroke fill={paper} d="M57 17h109v78H57z" />
                                <Stroke d="M65 25h93v52H65zM66 69l25-25 33 33m-14-14 17-16 31 28M66 86h37" />
                                <Hatch d="M66 70l25-26 33 33H66z" />
                                <circle cx="137" cy="37" r="7" stroke="var(--primary)" strokeWidth="2" />
                                <Stroke color="accent" d="M134 86h17m-5-5 5 5-5 4" />
                            </g>
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Display
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/views/form">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <g transform="rotate(-5 105 55)">
                                <Hatch d="M60 21h82v82H60z" />
                                <Stroke fill={paper} d="M55 16h81v82H55z" />
                                <Stroke fill={paper} d="M79 12h10c0-10 13-10 13 0h9v12H79z" />
                                <Stroke d="M67 35h12v12H67zM67 55h12v12H67zM67 75h12v12H67zM89 41h34M89 61h26M89 81h14" />
                                <Stroke color="accent" d="M68 39l6 5 10-13M68 59l6 5 10-13" />
                                <Stroke fill={paper} d="M114 89l4-15 45-41 11 11-46 41zM118 74l10 11m28-45 10 11" />
                                <Stroke color="accent" d="M124 79l37-34" />
                            </g>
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
            <Link to="/views/charts">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M39 18v73h137M53 91V68h17v23m44 0V53h17v38" />
                            <Hatch d="M83 90V46h17v44zM144 90V32h17v58z" />
                            <Stroke color="accent" d="M51 54l38-25 30 10 42-26m-15 1 15-1-5 13" />
                            <Stroke d="M33 34h6m-6 19h6m-6 19h6M61 91v5m30-5v5m31-5v5m30-5v5" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Charts
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
            <Link to="/views/maps">
                <Card>
                    <Stack gap={3}>
                        <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                            <Stroke d="M34 35l44-13 48 15 45-14 6 60-48 15-52-15-45 13zM78 22l-1 61m49-46 3 61" />
                            <Hatch d="M34 35l44-13-1 15-44 24zM99 90l20-23 9 4 1 27zM145 57l28-16 4 42-19 6z" />
                            <Stroke d="M33 78l44-26 25 7 25-12m-50 5 14-25m38 49 23-16 21 5" />
                            <path
                                stroke="var(--primary)"
                                strokeDasharray="4 5"
                                strokeWidth="2"
                                d="M52 80Q82 49 107 73T150 47"
                            />
                            <Stroke
                                color="accent"
                                fill={paper}
                                d="M107 72C102 61 83 43 83 31a24 24 0 0 1 48 0c0 14-19 32-24 41z"
                            />
                            <circle cx="107" cy="31" r="9" stroke="var(--primary)" strokeWidth="2" />
                        </Sketch>
                        <Stack direction="horizontal" align="center" justify="between">
                            <Text size="base" weight="medium">
                                Maps
                            </Text>
                            <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                        </Stack>
                    </Stack>
                </Card>
            </Link>
        </Grid>
    );
}
