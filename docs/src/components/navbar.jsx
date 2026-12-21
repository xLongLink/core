import { Box, CodeBlock, Navbar, Stack, Text } from '@xlonglink/core/ui';

export const frontmatter = { title: 'Navbar', section: 'Layout components', icon: 'grid-2x2' };

export default function Example() {
    return (
        <Stack gap={5}>
            <Box background="outline">
                <Navbar
                    bordered={false}
                    brand="Store"
                    href="/"
                    items={[
                        { label: 'Cards', href: '/components/card' },
                        { label: 'Tiles', href: '/components/tile', variant: 'primary' }
                    ]}
                />
            </Box>
            <Text as="p">Below 64rem, links move into a menu. Controls stay visible beside the brand.</Text>
            <CodeBlock
                language="jsx"
                code={`<Navbar
    brand="Store"
    href="/"
    homeLabel="Store home"
    bordered={false}
    controls={<ThemeToggle />}
    items={[
        { label: 'Orders', href: '/orders' },
        { label: 'Sign in', href: '/login', variant: 'primary' }
    ]}
/>`}
            />
            <Text as="p">Use fixed to overlay the page. The background and border appear as you scroll.</Text>
            <Text as="p">Set bordered to false when the surrounding layout provides its own divider.</Text>
        </Stack>
    );
}
