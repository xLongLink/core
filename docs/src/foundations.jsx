import { Badge, Button, Checkbox, Field, Heading, Icon, Input, Stack, Text } from '@xlonglink/core/ui';
import { Copy, Palette } from 'lucide-react';
import { useState } from 'react';

export const frontmatter = { title: 'Foundations', section: 'Guide', icon: Palette, order: 2 };

const palettes = {
    interface: [
        'background',
        'dashboard',
        'card',
        'muted',
        'foreground',
        'muted-foreground',
        'border',
        'input',
        'row-hover',
        'row-selected',
        'primary',
        'destructive'
    ],
    charts: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']
};

const surfaces = {
    Radius: ['rounded-xs', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'],
    Borders: ['border-border', 'border-input', 'border-ring'],
    Shadows: ['shadow-xs', 'shadow-sm', 'shadow-md', 'shadow-lg', 'shadow-xl']
};

function ButtonSizes() {
    const [message, setMessage] = useState('');

    async function copy(size) {
        const prop = `size="${size}"`;
        try {
            await navigator.clipboard.writeText(prop);
            setMessage(`Copied ${prop}`);
        } catch {
            setMessage(`Copy manually: ${prop}`);
        }
    }

    return (
        <Stack gap={3}>
            <Text role="status" size="sm" tone="muted">
                {message || 'Select a button to copy its size prop.'}
            </Text>
            <div className="foundation-samples foundation-controls">
                {['xs', 'sm', 'md', 'lg'].map((size) => {
                    const iconSize = `icon-${size}`;
                    return (
                        <Stack key={size} gap={2}>
                            <Stack direction="horizontal" gap={2} align="center" wrap="wrap">
                                <Button size={size} onClick={() => copy(size)}>
                                    Copy {size}
                                </Button>
                                <Button
                                    size={iconSize}
                                    variant="outline"
                                    aria-label={`Copy ${iconSize}`}
                                    onClick={() => copy(iconSize)}
                                >
                                    <Copy aria-hidden />
                                </Button>
                            </Stack>
                            <Text font="mono" size="xs" tone="muted">
                                {size} / {iconSize}
                            </Text>
                        </Stack>
                    );
                })}
            </div>
        </Stack>
    );
}

function InteractionStates() {
    const [enabled, setEnabled] = useState(true);
    const [name, setName] = useState('');
    return (
        <Stack gap={4}>
            <Field label="Enable editing">
                <Checkbox value={enabled} onChange={setEnabled} />
            </Field>
            <Field label="Display name" required error={enabled && !name.trim() ? 'Enter a display name.' : undefined}>
                <Input value={name} onChange={setName} disabled={!enabled} />
            </Field>
        </Stack>
    );
}

export default function Foundations() {
    return (
        <Stack gap={8}>
            <Stack as="section" gap={4}>
                <Heading level={2} size={4}>
                    Colors
                </Heading>
                {Object.entries(palettes).map(([name, tokens]) => (
                    <div key={name} className={`foundation-samples foundation-${name}`}>
                        {tokens.map((token) => (
                            <Stack key={token} gap={2}>
                                <div
                                    className="foundation-swatch rounded-md"
                                    style={{ backgroundColor: `var(--${token})` }}
                                />
                                <Text font="mono" size="xs">
                                    --{token}
                                </Text>
                            </Stack>
                        ))}
                    </div>
                ))}
                <Stack direction="horizontal" wrap="wrap" gap={2}>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="info">Information</Badge>
                    <Badge variant="destructive">Error</Badge>
                </Stack>
            </Stack>
            <Stack as="section">
                <Heading level={2} size={4}>
                    Typography
                </Heading>
                {['2xl', 'xl', 'lg', 'base', 'sm', 'xs'].map((size) => (
                    <Stack key={size} direction="horizontal" align="center" justify="between" wrap="wrap">
                        <Text size={size}>Order history</Text>
                        <Text font="mono" tone="muted" size="sm">
                            text-{size}
                        </Text>
                    </Stack>
                ))}
                <Stack direction="horizontal" wrap="wrap" gap={4}>
                    {['normal', 'medium', 'semibold', 'bold'].map((weight) => (
                        <Text key={weight} weight={weight}>
                            {weight}
                        </Text>
                    ))}
                </Stack>
            </Stack>
            <Stack as="section">
                <Heading level={2} size={4}>
                    Spacing
                </Heading>
                <Text size="sm" tone="muted">
                    Stack and Grid use the same units as Tailwind. One unit is 0.25rem.
                </Text>
                <div className="foundation-samples">
                    {[1, 2, 3, 4, 6].map((gap) => (
                        <Stack key={gap} gap={2}>
                            <Stack direction="horizontal" gap={gap} aria-hidden>
                                <span className="foundation-bar" />
                                <span className="foundation-bar" />
                            </Stack>
                            <Text font="mono" size="xs">{`gap={${gap}}`}</Text>
                        </Stack>
                    ))}
                </div>
            </Stack>
            <Stack as="section">
                <Heading level={2} size={4}>
                    Button sizes
                </Heading>
                <ButtonSizes />
            </Stack>
            <Stack as="section">
                <Heading level={2} size={4}>
                    Icon sizes
                </Heading>
                <div className="foundation-samples foundation-controls">
                    {['sm', 'md', 'lg', 'xl'].map((size) => (
                        <Stack key={size} gap={2}>
                            <Stack direction="horizontal" align="center">
                                <Icon icon="package" size={size} />
                                <Icon icon="package" size={size} tile="outline" />
                            </Stack>
                            <Text font="mono" size="xs">
                                {size}
                            </Text>
                        </Stack>
                    ))}
                </div>
            </Stack>
            {Object.entries(surfaces).map(([title, utilities]) => (
                <Stack key={title} as="section">
                    <Heading level={2} size={4}>
                        {title}
                    </Heading>
                    <div className={`foundation-samples foundation-${title.toLowerCase()}`}>
                        {utilities.map((utility) => (
                            <Stack key={utility} gap={2}>
                                <div className={`foundation-swatch ${utility}`} />
                                <Text font="mono" size="xs">
                                    {utility}
                                </Text>
                            </Stack>
                        ))}
                    </div>
                </Stack>
            ))}
            <Stack as="section">
                <Heading level={2} size={4}>
                    Interaction states
                </Heading>
                <InteractionStates />
            </Stack>
        </Stack>
    );
}
