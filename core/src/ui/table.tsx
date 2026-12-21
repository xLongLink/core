import type { ComponentProps } from 'react';

import { controlProps, type PublicProps } from '../lib/props.js';
import { cn } from '../utils.js';

function Table({ wrap = false, ...props }: PublicProps<ComponentProps<'table'>> & { wrap?: boolean }) {
    return (
        <div data-slot="table-container" className="relative w-full overflow-x-auto">
            <table
                data-slot="table"
                data-wrap={wrap || undefined}
                className="w-full caption-bottom text-sm data-wrap:[&_td]:whitespace-normal"
                {...controlProps(props)}
            />
        </div>
    );
}

function TableHeader(props: PublicProps<ComponentProps<'thead'>>) {
    return <thead data-slot="table-header" className="[&_tr]:border-b" {...controlProps(props)} />;
}

function TableBody(props: PublicProps<ComponentProps<'tbody'>>) {
    return <tbody data-slot="table-body" className="[&_tr:last-child]:border-0" {...controlProps(props)} />;
}

function TableFooter(props: PublicProps<ComponentProps<'tfoot'>>) {
    return (
        <tfoot
            data-slot="table-footer"
            className="border-t bg-muted/50 font-medium [&>tr]:last:border-b-0"
            {...controlProps(props)}
        />
    );
}

function TableRow(props: PublicProps<ComponentProps<'tr'>>) {
    return (
        <tr
            data-slot="table-row"
            className="border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted"
            {...controlProps(props)}
        />
    );
}

function TableHead({
    align = 'start',
    ...props
}: Omit<PublicProps<ComponentProps<'th'>>, 'align'> & { align?: 'start' | 'center' | 'end' }) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                'h-10 px-2 align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pe-0',
                align === 'end' ? 'text-end' : align === 'center' ? 'text-center' : 'text-start'
            )}
            {...controlProps(props)}
        />
    );
}

function TableCell({
    align = 'start',
    ...props
}: Omit<PublicProps<ComponentProps<'td'>>, 'align'> & { align?: 'start' | 'center' | 'end' }) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                'p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pe-0',
                align === 'end' ? 'text-end' : align === 'center' ? 'text-center' : 'text-start'
            )}
            {...controlProps(props)}
        />
    );
}

function TableCaption(props: PublicProps<ComponentProps<'caption'>>) {
    return (
        <caption data-slot="table-caption" className="mt-4 text-sm text-muted-foreground" {...controlProps(props)} />
    );
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
