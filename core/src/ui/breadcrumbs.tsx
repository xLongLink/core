import { Fragment, type ReactNode } from 'react';

import { Anchor } from '../lib/navigation.js';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from './breadcrumb.js';
import { Text } from './text.js';

export type BreadcrumbEntry = { label: ReactNode; href?: string };

export function Breadcrumbs({ items }: { items: readonly BreadcrumbEntry[] }) {
    if (items.length === 0) return null;

    return (
        <div className="min-w-0 overflow-hidden [&_ol]:flex-nowrap [&_li:not([aria-hidden])]:min-w-0 [&_li>*]:min-w-0">
            <Breadcrumb aria-label="Breadcrumb">
                <BreadcrumbList>
                    {items.map(({ label, href }, index) => {
                        let entry = <Text maxLines={1}>{label}</Text>;
                        if (index === items.length - 1) {
                            entry = <BreadcrumbPage>{entry}</BreadcrumbPage>;
                        } else if (href !== undefined) {
                            entry = (
                                <BreadcrumbLink render={<Anchor />} href={href}>
                                    {entry}
                                </BreadcrumbLink>
                            );
                        }

                        return (
                            <Fragment key={href ?? index}>
                                {index > 0 && <BreadcrumbSeparator />}
                                <BreadcrumbItem>{entry}</BreadcrumbItem>
                            </Fragment>
                        );
                    })}
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    );
}
