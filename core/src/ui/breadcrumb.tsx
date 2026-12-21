import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import * as React from 'react';

import { controlProps, type PublicProps } from '../lib/props.js';

function Breadcrumb({ ...props }: PublicProps<React.ComponentProps<'nav'>>) {
    return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...controlProps(props)} />;
}

function BreadcrumbList({ ...props }: PublicProps<React.ComponentProps<'ol'>>) {
    return (
        <ol
            data-slot="breadcrumb-list"
            className="flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground"
            {...controlProps(props)}
        />
    );
}

function BreadcrumbItem({ ...props }: PublicProps<React.ComponentProps<'li'>>) {
    return <li data-slot="breadcrumb-item" className="inline-flex items-center gap-1" {...controlProps(props)} />;
}

function BreadcrumbLink({
    render,
    ...props
}: PublicProps<React.ComponentProps<'a'>> & { render?: React.ReactElement }) {
    return useRender({
        defaultTagName: 'a',
        props: mergeProps<'a'>({ className: 'transition-colors hover:text-foreground' }, props),
        render,
        state: { slot: 'breadcrumb-link' }
    });
}

function BreadcrumbPage({ ...props }: PublicProps<React.ComponentProps<'span'>>) {
    return (
        <span
            data-slot="breadcrumb-page"
            role="link"
            aria-disabled="true"
            aria-current="page"
            className="font-normal text-foreground"
            {...controlProps(props)}
        />
    );
}

function BreadcrumbSeparator({ children, ...props }: PublicProps<React.ComponentProps<'li'>>) {
    return (
        <li
            data-slot="breadcrumb-separator"
            role="presentation"
            aria-hidden="true"
            className="[&>svg]:size-3.5"
            {...controlProps(props)}
        >
            {children ?? <ChevronRightIcon />}
        </li>
    );
}

function BreadcrumbEllipsis({ ...props }: PublicProps<React.ComponentProps<'span'>>) {
    return (
        <span
            data-slot="breadcrumb-ellipsis"
            role="presentation"
            aria-hidden="true"
            className="flex size-5 items-center justify-center [&>svg]:size-4"
            {...controlProps(props)}
        >
            <MoreHorizontalIcon />
            <span className="sr-only">More</span>
        </span>
    );
}

export {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis
};
