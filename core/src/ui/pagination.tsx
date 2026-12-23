import { ChevronLeft, ChevronRight, MoreHorizontalIcon } from 'lucide-react';
import { useState } from 'react';
import * as React from 'react';

import { cn } from '../utils.js';
import { Button } from './button.js';

/** Navigates pages of table or gallery items without owning their data or selection. */
export function Pagination(props: {
    /** Current page number, starting at 1. */
    page: number;
    /** Receives the selected page number. */
    onPageChange: (page: number) => void;
    totalItems: number;
    pageSize: number;
    /** Accessible navigation label; defaults to Pagination. */
    label?: string;
}) {
    const [requestedPage, setRequestedPage] = useState<number>();

    // Keep page counts finite and retain the existing positive-integer page-size fallback.
    const pageSize = Number.isFinite(props.pageSize) ? Math.max(1, Math.floor(props.pageSize)) : 10;
    const totalPages = Math.ceil(props.totalItems / pageSize);

    if (!Number.isFinite(totalPages) || totalPages <= 0) return null;
    const page = Number.isFinite(props.page) ? Math.min(totalPages, Math.max(1, Math.floor(props.page))) : 1;

    // Keep long collections bounded while retaining direct access to their first and last pages.
    const start = totalPages <= 7 || page <= 4 ? 1 : page >= totalPages - 3 ? totalPages - 4 : page - 1;

    const end = totalPages <= 7 ? totalPages : page <= 4 ? 5 : page >= totalPages - 3 ? totalPages : page + 1;

    const pages: (number | 'before' | 'after')[] = [];

    if (start > 1) pages.push(1, 'before');
    pages.push(...Array.from({ length: Math.min(7, end - start + 1) }, (_, index) => start + index));

    if (end < totalPages) pages.push('after', totalPages);

    /** Notify the owner synchronously and announce only user-driven navigation. */
    function select(target: number) {
        const nextPage = Math.min(totalPages, Math.max(1, target));
        props.onPageChange(nextPage);
        setRequestedPage(nextPage);
    }

    // Native buttons change local data rather than pretending that each page has a URL.
    return (
        <PaginationRoot aria-label={props.label ?? 'Pagination'} className="@container">
            <PaginationContent>
                <PaginationItem>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Go to previous page"
                        disabled={page <= 1}
                        focusableWhenDisabled
                        onClick={() => select(page - 1)}
                    >
                        <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
                    </Button>
                </PaginationItem>
                <PaginationItem className="px-2 text-sm tabular-nums @min-[19rem]:hidden">
                    {page} / {totalPages}
                </PaginationItem>
                {pages.map((item) =>
                    item !== 'before' && item !== 'after' ? (
                        <PaginationItem key={item} className="hidden @min-[19rem]:block">
                            <Button
                                type="button"
                                variant={item === page ? 'outline' : 'ghost'}
                                size="icon"
                                aria-label={`Go to page ${item}`}
                                aria-current={item === page ? 'page' : undefined}
                                onClick={() => select(item)}
                            >
                                {item}
                            </Button>
                        </PaginationItem>
                    ) : (
                        <PaginationItem key={item} className="hidden @min-[19rem]:block">
                            <PaginationEllipsis />
                        </PaginationItem>
                    )
                )}
                <PaginationItem>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Go to next page"
                        disabled={page >= totalPages}
                        focusableWhenDisabled
                        onClick={() => select(page + 1)}
                    >
                        <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
                    </Button>
                </PaginationItem>
            </PaginationContent>
            <span className="sr-only" role="status">
                {requestedPage === props.page && page === props.page ? `Page ${page} of ${totalPages}` : ''}
            </span>
        </PaginationRoot>
    );
}

function PaginationRoot({ className, ...props }: React.ComponentProps<'nav'>) {
    return (
        <nav
            role="navigation"
            aria-label="pagination"
            data-slot="pagination"
            className={cn('mx-auto flex w-full justify-center', className)}
            {...props}
        />
    );
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
    return <ul data-slot="pagination-content" className={cn('flex items-center gap-0.5', className)} {...props} />;
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
    return <li data-slot="pagination-item" {...props} />;
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            aria-hidden
            data-slot="pagination-ellipsis"
            className={cn("flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4", className)}
            {...props}
        >
            <MoreHorizontalIcon />
            <span className="sr-only">More pages</span>
        </span>
    );
}
