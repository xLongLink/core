import { type ReactNode, useContext, useId } from 'react';

import { Loader } from '../brand/loader.js';
import { SidebarContext, useSidebar } from '../hooks/use-sidebar.js';
import { Separator } from '../ui/separator.js';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarProvider,
    SidebarSeparator,
    SidebarTrigger
} from '../ui/sidebar.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { cn } from '../utils.js';

export type CardLayoutProps = {
    sidebarHeader?: ReactNode;
    navigation?: ReactNode;
    sidebarFooter?: ReactNode;
    breadcrumb?: ReactNode;
    actions?: ReactNode;
    loading?: boolean | string;
    children?: ReactNode;
};

export function DashboardLoading({ label = 'Loading page', fullPage }: { label?: string; fullPage?: boolean }) {
    return (
        <div
            role="status"
            aria-label={label}
            className="flex flex-1 items-center justify-center"
            style={fullPage ? { minHeight: '100dvh' } : undefined}
        >
            <Loader aria-hidden />
        </div>
    );
}

function hasContent(slot: ReactNode) {
    return slot != null && typeof slot !== 'boolean';
}

/** Keeps the main surface mounted when the sidebar switches between a rail and a drawer. */
export function CardLayout({ loading, children, ...props }: CardLayoutProps) {
    const sidebar = useContext(SidebarContext);
    const content = loading ? <DashboardLoading label={typeof loading === 'string' ? loading : undefined} /> : children;
    if (!hasContent(props.navigation) && !hasContent(props.sidebarHeader) && !hasContent(props.sidebarFooter)) {
        return (
            <Surface breadcrumb={props.breadcrumb} actions={props.actions}>
                {content}
            </Surface>
        );
    }
    const shell = <SidebarShell {...props}>{content}</SidebarShell>;
    return <TooltipProvider>{sidebar ? shell : <SidebarProvider>{shell}</SidebarProvider>}</TooltipProvider>;
}

export { CardLayout as Dashboard, type CardLayoutProps as DashboardProps };

function SidebarShell({ sidebarHeader, navigation, sidebarFooter, breadcrumb, actions, children }: CardLayoutProps) {
    const { state, isMobile, openMobile } = useSidebar();
    const collapsed = !isMobile && state === 'collapsed';
    const expanded = isMobile ? openMobile : !collapsed;
    const navId = useId();

    return (
        <>
            <Sidebar collapsible="icon">
                {hasContent(sidebarHeader) && (
                    <>
                        <SidebarHeader>
                            <SidebarMenu>
                                <SidebarMenuItem>{sidebarHeader}</SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarHeader>
                        <SidebarSeparator />
                    </>
                )}
                <SidebarContent>
                    <SidebarGroup>
                        <nav aria-label="Section navigation" id={navId}>
                            {navigation}
                        </nav>
                    </SidebarGroup>
                </SidebarContent>
                {hasContent(sidebarFooter) && (
                    <>
                        <SidebarSeparator />
                        <SidebarFooter>
                            <SidebarMenu>
                                <SidebarMenuItem>{sidebarFooter}</SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarFooter>
                    </>
                )}
            </Sidebar>
            <Surface
                collapsed={collapsed}
                trigger={
                    <SidebarTrigger
                        type="button"
                        aria-controls={navId}
                        aria-expanded={expanded}
                        aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
                    />
                }
                breadcrumb={breadcrumb}
                actions={actions}
            >
                {children}
            </Surface>
        </>
    );
}

function Surface({
    collapsed,
    trigger,
    breadcrumb,
    actions,
    children
}: Pick<CardLayoutProps, 'breadcrumb' | 'actions' | 'children'> & { collapsed?: boolean; trigger?: ReactNode }) {
    const toolbar = hasContent(trigger) || hasContent(breadcrumb) || hasContent(actions);
    return (
        <main className="relative isolate grid min-h-dvh min-w-0 flex-1 grid-cols-[minmax(0,1fr)] pb-[env(safe-area-inset-bottom,0px)]">
            <div
                aria-hidden="true"
                className={cn(
                    'pointer-events-none sticky top-0 z-0 col-start-1 row-start-1 h-dvh self-start bg-background p-2',
                    collapsed && 'ps-0'
                )}
            >
                <div className="h-full rounded-xl bg-dashboard" />
            </div>
            <div className={cn('relative z-10 col-start-1 row-start-1 flex min-w-0 flex-col p-2', collapsed && 'ps-0')}>
                {toolbar && (
                    <div className="sticky top-2 z-20 flex min-h-14 shrink-0 items-center gap-2 rounded-t-xl bg-dashboard px-4 text-muted-foreground">
                        {trigger}
                        {trigger && hasContent(breadcrumb) && (
                            <div className="flex h-5">
                                <Separator orientation="vertical" />
                            </div>
                        )}
                        <div className="min-w-0 flex-1">{breadcrumb}</div>
                        {actions}
                    </div>
                )}
                {children}
            </div>
            <div
                aria-hidden="true"
                className={cn(
                    'pointer-events-none sticky top-0 z-20 col-start-1 row-start-1 h-dvh self-start rounded-[calc(var(--radius)+0.75rem)] border-8 border-background',
                    collapsed && 'border-s-0'
                )}
            />
        </main>
    );
}
