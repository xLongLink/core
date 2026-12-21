import { Breadcrumbs, CodeBlock, Stack, Text } from '@xlonglink/core/ui';

export const frontmatter = { title: 'Breadcrumbs', section: 'Layout components', icon: 'chevrons-right' };

export default function Example() {
    return (
        <Stack gap={5}>
            <Breadcrumbs
                items={[{ label: 'Home', href: '/' }, { label: 'Layout components' }, { label: 'Breadcrumbs' }]}
            />
            <Text as="p">The last item marks the current page. Give an ancestor an href to make it a link.</Text>
            <CodeBlock
                language="jsx"
                code={`<Breadcrumbs items={[
    { label: 'Store' },
    { label: 'Orders', href: '/orders' },
    { label: 'Order 42' }
]} />`}
            />
        </Stack>
    );
}
