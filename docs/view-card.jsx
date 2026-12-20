import { Sketch } from '@xlonglink/core/react';
import { Card } from '@xlonglink/core/ui/card';
import { Icon } from '@xlonglink/core/ui/icon';
import { Stack } from '@xlonglink/core/ui/stack';
import { Text } from '@xlonglink/core/ui/text';
import { useHref, useLinkClickHandler } from 'react-router';

/** Link to a guide with its illustration. */
export function ViewCard({ to, title, children }) {
    const href = useHref(to);
    const onNavigate = useLinkClickHandler(to);

    return (
        <Card href={href} onNavigate={onNavigate} label={title}>
            <Stack gap={3}>
                <Sketch viewBox="0 0 210 110" aria-hidden width="100%" height={112}>
                    {children}
                </Sketch>
                <Stack direction="horizontal" align="center" justify="between">
                    <Text size="base" weight="medium">
                        {title}
                    </Text>
                    <Icon icon="chevron-right" size="sm" tone="muted" aria-hidden />
                </Stack>
            </Stack>
        </Card>
    );
}
