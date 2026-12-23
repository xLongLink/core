import { Box, Button, ButtonGroup, Stack } from '@xlonglink/core/ui';
import { useState } from 'react';

export function ResponsivePreview({ label, children }) {
    const [narrow, setNarrow] = useState(true);
    return (
        <Box role="region" aria-label={label} background="outline" padding={4}>
            <div className="responsive-preview">
                <Stack align="center" gap={4}>
                    <ButtonGroup aria-label="Preview width">
                        <Button
                            size="sm"
                            variant={narrow ? 'primary' : 'outline'}
                            aria-pressed={narrow}
                            onClick={() => setNarrow(true)}
                        >
                            320px
                        </Button>
                        <Button
                            size="sm"
                            variant={narrow ? 'outline' : 'primary'}
                            aria-pressed={!narrow}
                            onClick={() => setNarrow(false)}
                        >
                            Full width
                        </Button>
                    </ButtonGroup>
                    <Box width="100%" maxWidth={narrow ? 320 : undefined}>
                        {children}
                    </Box>
                </Stack>
            </div>
        </Box>
    );
}
