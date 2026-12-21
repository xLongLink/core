import { Menu } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';

import { useMediaQuery } from '../hooks/use-media-query.js';
import { Anchor } from '../lib/navigation.js';
import { cn } from '../utils.js';
import { Button } from './button.js';
import { Link } from './link.js';
import { Sheet } from './sheet.js';
import { Stack } from './stack.js';

export type NavbarItem = { label: string; href: string; isExternalLink?: boolean; variant?: 'primary' };

export function Navbar({
    brand,
    href,
    homeLabel = 'Home',
    items,
    controls,
    fixed = false,
    'aria-label': label = 'Main navigation'
}: {
    brand: ReactNode;
    href: string;
    homeLabel?: string;
    items: readonly NavbarItem[];
    controls?: ReactNode;
    fixed?: boolean;
    'aria-label'?: string;
}) {
    const desktop = useMediaQuery('(min-width: 64rem)');
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        if (!fixed) return;
        const update = () => setScrolled(window.scrollY > 0);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, [fixed]);

    return (
        <header
            data-slot="navbar"
            className={cn(
                'px-4 text-foreground [--primary:var(--foreground)] [--primary-foreground:var(--background)] sm:px-8',
                (!fixed || scrolled) && 'inset-shadow-[0_-1px_var(--border)]',
                fixed ? 'fixed inset-x-0 top-0 z-30' : 'bg-background',
                fixed && scrolled && 'bg-background/50 backdrop-blur-sm'
            )}
        >
            <nav className="flex w-full items-center gap-2 py-3" aria-label={label}>
                <Anchor
                    href={href}
                    aria-label={homeLabel}
                    className="flex min-w-0 max-w-[44vw] items-center text-inherit no-underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 [&_svg]:max-w-full"
                >
                    {brand}
                </Anchor>
                <div className="ms-auto flex min-w-0 items-center justify-end gap-1">
                    {controls}
                    <div className="hidden items-center gap-6 lg:flex">
                        <Links items={items} />
                    </div>
                    {!desktop && <MobileMenu items={items} />}
                </div>
            </nav>
        </header>
    );
}

function Links({ items, close }: { items: readonly NavbarItem[]; close?: () => void }) {
    return items.map(({ label, href, isExternalLink, variant }) => (
        <Link
            key={href}
            href={href}
            isExternalLink={isExternalLink}
            variant={variant}
            tone={close || variant ? undefined : 'muted'}
            size={variant && !close ? 'sm' : undefined}
            onClick={close}
        >
            {label}
        </Link>
    ));
}

function MobileMenu({ items }: { items: readonly NavbarItem[] }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="lg:hidden">
            <Sheet
                title="Navigation"
                open={open}
                onOpenChange={setOpen}
                trigger={
                    <Button variant="ghost" size="icon" aria-label="Open navigation">
                        <Menu aria-hidden size={20} />
                    </Button>
                }
            >
                <Stack as="nav" aria-label="Public pages" gap={4}>
                    <Links items={items} close={() => setOpen(false)} />
                </Stack>
            </Sheet>
        </div>
    );
}
