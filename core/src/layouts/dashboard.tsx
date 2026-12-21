import { type ReactNode, useId } from 'react';

import { useSidebar } from '../hooks/use-sidebar.js';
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

export type DashboardProps = {
    sidebarHeader?: ReactNode;
    navigation?: ReactNode;
    sidebarFooter?: ReactNode;
    breadcrumb?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
};

/** Keeps the main surface mounted when the sidebar switches between a rail and a drawer. */
export function Dashboard(props: DashboardProps) {
    if (props.navigation == null && props.sidebarHeader == null && props.sidebarFooter == null) {
        return (
            <Surface breadcrumb={props.breadcrumb} actions={props.actions}>
                {props.children}
            </Surface>
        );
    }
    return (
        <TooltipProvider>
            <SidebarProvider>
                <DashboardShell {...props} />
            </SidebarProvider>
        </TooltipProvider>
    );
}

function DashboardShell({ sidebarHeader, navigation, sidebarFooter, breadcrumb, actions, children }: DashboardProps) {
    const { state, isMobile, openMobile } = useSidebar();
    const collapsed = !isMobile && state === 'collapsed';
    const expanded = isMobile ? openMobile : !collapsed;
    const navId = useId();

    return (
        <>
            <Sidebar collapsible="icon">
                {sidebarHeader != null && (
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
                {sidebarFooter != null && (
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
            <main className="min-w-0 flex-1 pb-[env(safe-area-inset-bottom,0px)]">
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
            </main>
        </>
    );
}

function Surface({
    collapsed,
    trigger,
    breadcrumb,
    actions,
    children
}: Pick<DashboardProps, 'breadcrumb' | 'actions' | 'children'> & { collapsed?: boolean; trigger?: ReactNode }) {
    const toolbar = trigger != null || breadcrumb != null || actions != null;
    return (
        <div
            className={cn(
                'relative isolate grid min-h-dvh min-w-0 grid-cols-[minmax(0,1fr)] [--surface-content-height:calc(100dvh-1rem-var(--toolbar-height))]',
                toolbar ? '[--toolbar-height:3.5rem]' : '[--toolbar-height:0px]'
            )}
        >
            <div
                aria-hidden="true"
                className={cn(
                    'pointer-events-none sticky top-0 z-0 col-start-1 row-start-1 h-dvh self-start bg-background p-2',
                    collapsed && 'ps-0'
                )}
            >
                <div className="h-full rounded-xl bg-card" />
            </div>
            <div
                className={cn(
                    'relative z-10 col-start-1 row-start-1 flex min-w-0 flex-col self-start p-2',
                    collapsed && 'ps-0'
                )}
            >
                {toolbar && (
                    <div className="sticky top-2 z-20 flex h-(--toolbar-height) shrink-0 items-center gap-2 rounded-t-xl bg-card px-4 text-muted-foreground">
                        {trigger}
                        {trigger && breadcrumb != null && (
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
        </div>
    );
}
