import { Children, type ReactElement, type ReactNode } from 'react';

import { Empty } from './empty.js';
import { Heading } from './heading.js';
import { Separator } from './separator.js';
import { Stack } from './stack.js';
import { Table, TableBody, TableCell, TableRow } from './table.js';

type SectionProps = { title: string; level?: 2 | 3; action?: ReactNode };

export function SettingsSection({ title, level = 2, action, children }: SectionProps & { children: ReactNode }) {
    return (
        <Stack gap={0}>
            <Stack gap={level === 3 ? 3 : 4}>
                <Stack gap={2} direction="horizontal" justify="between" align="center" wrap="wrap">
                    <Heading level={level} size={level === 3 ? 4 : undefined}>
                        {title}
                    </Heading>
                    {action}
                </Stack>
                <Separator />
            </Stack>
            {children}
        </Stack>
    );
}

export function SettingsTable({
    columns,
    children,
    empty = <Empty title="No data" />,
    ...section
}: { columns: number; children: ReactElement | readonly ReactElement[]; empty?: ReactNode } & (
    SectionProps | { title?: never }
)) {
    const table = (
        <Table wrap>
            <TableBody>
                {Children.count(children) ? (
                    children
                ) : (
                    <TableRow>
                        <TableCell colSpan={columns} align="center">
                            {empty}
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
    return section.title === undefined ? table : <SettingsSection {...section}>{table}</SettingsSection>;
}
