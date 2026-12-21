import { Badge, Box, CodeBlock, Stack, Text, Tile } from '@xlonglink/core/ui';
import { useState } from 'react';

export const frontmatter = { title: 'Tile', section: 'Layout components', icon: 'square-mouse-pointer' };

export default function Example() {
    const [loading, setLoading] = useState(true);
    return (
        <Stack gap={6}>
            <Box background="outline" padding={6}>
                <Stack direction="horizontal" wrap="wrap" align="start" gap={7}>
                    <Tile icon="boxes" href="/components/card" label="Card">
                        <Badge variant="secondary">Layout</Badge>
                    </Tile>
                    <Tile loading={loading} icon="layers" href="/components/stack" label="Stack" />
                    <Tile
                        icon={loading ? 'plus' : 'minus'}
                        aria-label={loading ? 'Show Stack' : 'Show placeholder'}
                        variant="outline"
                        onClick={() => setLoading(!loading)}
                    />
                </Stack>
            </Box>
            <Text as="p">Use href for a link or onClick for an action. Give icon-only tiles an aria-label.</Text>
            <CodeBlock
                language="jsx"
                code={`<Tile href="/orders" icon="boxes" label="Orders">
    <Badge variant="secondary">Creating</Badge>
</Tile>
<Tile icon="plus" aria-label="New order" variant="outline" onClick={createOrder} />`}
            />
            <Text as="p">A loading tile shows a skeleton. It has no link or button until loading ends.</Text>
            <CodeBlock language="jsx" code={'<Tile loading />'} />
        </Stack>
    );
}
