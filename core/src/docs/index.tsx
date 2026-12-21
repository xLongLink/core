import {
    ArrowLeft,
    ArrowRight,
    Badge,
    Bell,
    BetweenHorizontalStart,
    BookOpen,
    Box,
    ChartArea,
    ChartBar,
    ChartLine,
    ChartNoAxesCombined,
    ChartPie,
    ChartRadar,
    ChevronsLeftRightEllipsis,
    ChevronsUpDown,
    CircleDot,
    Columns3,
    Compass,
    DollarSign,
    Ellipsis,
    ExternalLink,
    FileCode,
    FileSearch,
    FileText,
    Filter,
    Fingerprint,
    Folder,
    Frame,
    GalleryHorizontalEnd,
    Grid2X2,
    Heading,
    Heart,
    House,
    Image,
    Layers,
    Link,
    ListFilter,
    ListOrdered,
    ListTodo,
    ListTree,
    Loader,
    Map as MapIcon,
    MapPin,
    MapPinned,
    Milestone,
    Moon,
    Network,
    PackageOpen,
    Palette,
    PanelLeft,
    PanelsTopLeft,
    Pencil,
    Radius,
    RectangleHorizontal,
    Rocket,
    Route,
    Search,
    SeparatorHorizontal,
    Settings,
    SlidersHorizontal,
    SlidersVertical,
    Sparkles,
    SquareCheck,
    SquareMousePointer,
    Star,
    Sun,
    Table as TableIcon,
    Table2,
    Terminal,
    TextAlignStart,
    TextCursorInput,
    TextSelect,
    Timer,
    ToggleLeft,
    Type,
    UserRound,
    Waypoints,
    Workflow,
    X
} from 'lucide-react';
import {
    type ComponentProps,
    type ComponentPropsWithoutRef,
    type ComponentType,
    isValidElement,
    type ReactElement,
    type ReactNode,
    useContext,
    useEffect,
    useRef,
    useState
} from 'react';

import { CodeBlock as CodeExample } from '../lib/code-block.js';
import { Anchor, PathContext } from '../lib/navigation.js';
import { Tabs } from '../ui/tabs.js';
import { cn } from '../utils.js';
import { Diagram } from './diagram.js';
import { GitHubIcon } from './github.js';

// # Pages
export const sidebarIcons = {
    'arrow-left': ArrowLeft,
    badge: Badge,
    bell: Bell,
    'between-horizontal-start': BetweenHorizontalStart,
    book: BookOpen,
    box: Box,
    'chart-area': ChartArea,
    'chart-bar': ChartBar,
    'chart-line': ChartLine,
    'chart-no-axes-combined': ChartNoAxesCombined,
    'chart-pie': ChartPie,
    'chart-radar': ChartRadar,
    'chevrons-left-right-ellipsis': ChevronsLeftRightEllipsis,
    'chevrons-up-down': ChevronsUpDown,
    'circle-dot': CircleDot,
    'columns-3': Columns3,
    compass: Compass,
    'dollar-sign': DollarSign,
    ellipsis: Ellipsis,
    file: FileText,
    'file-code': FileCode,
    'file-search': FileSearch,
    filter: Filter,
    fingerprint: Fingerprint,
    folder: Folder,
    frame: Frame,
    'gallery-horizontal-end': GalleryHorizontalEnd,
    'grid-2x2': Grid2X2,
    heading: Heading,
    heart: Heart,
    house: House,
    image: Image,
    layers: Layers,
    link: Link,
    'list-filter': ListFilter,
    'list-ordered': ListOrdered,
    'list-todo': ListTodo,
    'list-tree': ListTree,
    loader: Loader,
    map: MapIcon,
    'map-pin': MapPin,
    'map-pinned': MapPinned,
    milestone: Milestone,
    moon: Moon,
    network: Network,
    'package-open': PackageOpen,
    palette: Palette,
    'panel-left': PanelLeft,
    'panels-top-left': PanelsTopLeft,
    pencil: Pencil,
    radius: Radius,
    'rectangle-horizontal': RectangleHorizontal,
    rocket: Rocket,
    route: Route,
    search: Search,
    'separator-horizontal': SeparatorHorizontal,
    settings: Settings,
    'sliders-horizontal': SlidersHorizontal,
    'sliders-vertical': SlidersVertical,
    sparkles: Sparkles,
    'square-check': SquareCheck,
    'square-mouse-pointer': SquareMousePointer,
    star: Star,
    sun: Sun,
    table: TableIcon,
    'table-2': Table2,
    terminal: Terminal,
    'text-align-start': TextAlignStart,
    'text-cursor-input': TextCursorInput,
    'text-select': TextSelect,
    timer: Timer,
    'toggle-left': ToggleLeft,
    type: Type,
    'user-round': UserRound,
    waypoints: Waypoints,
    workflow: Workflow
};

type DocumentationIcon = keyof typeof sidebarIcons | ComponentType<{ size: number }>;

// # Landing
type LandingProps = { children: ReactNode; className?: string };

export function Landing({ children, className }: LandingProps) {
    return (
        <main
            className={cn(
                'landing @container/landing m-auto grid grid-cols-1 w-[min(1390px,100%-48px)]',
                'gap-[clamp(60px,11vh,124px)] pt-[clamp(88px,11vh,136px)] pb-21 max-[641px]:gap-12 max-[641px]:py-14',
                className
            )}
        >
            {children}
        </main>
    );
}

export function Hero({ children, className }: LandingProps) {
    return <section className={cn('hero', className)}>{children}</section>;
}

export function InstallCommand({ children, className }: { children: string; className?: string }) {
    return (
        <div
            className={cn(
                'install-command max-w-[450px] [.hero_&]:mt-7',
                '@min-[700px]/landing:w-[calc((100%-20px)/2)] @min-[1060px]/landing:w-[calc((100%-40px)/3)]',
                className
            )}
        >
            <CodeBlock>
                <code>{children}</code>
            </CodeBlock>
        </div>
    );
}

export function GuideCard({ href, children, className }: LandingProps & { href: string }) {
    return (
        <Anchor
            className={cn(
                'guide-card flex min-w-0 max-w-[450px] flex-[1_1_340px] flex-col gap-3',
                'rounded-[18px] border border-solid border-border p-[clamp(22px,2vw,32px)] text-pretty text-muted-foreground',
                'hover:border-muted-foreground hover:text-foreground focus-visible:border-muted-foreground focus-visible:text-foreground',
                'motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-[3px] motion-safe:focus-visible:-translate-y-[3px]',
                '[&>svg]:mb-6 [&>svg]:h-[174px] [&>svg]:w-full [&>svg]:max-w-[264px] [&>svg]:self-center',
                className
            )}
            href={href}
        >
            {children}
        </Anchor>
    );
}

export function GuideCards({ children, className }: LandingProps) {
    return (
        <nav
            className={cn('guide-cards flex flex-wrap justify-center gap-5 max-[641px]:gap-3.5', className)}
            aria-label="Guides"
        >
            {children}
        </nav>
    );
}

// # Content blocks
export function DocsTabs({ children }: { children: ReactElement<{ 'data-label': string; children: ReactNode }>[] }) {
    const items = children.map(({ props }) => ({
        value: props['data-label'],
        label: props['data-label'],
        content: props.children
    }));
    return (
        <div className="[&_[role=tab]]:w-auto [&_[role=tab]]:px-3 [&_[role=tabpanel]>:first-child]:mt-1">
            <Tabs variant="line" items={items} />
        </div>
    );
}

export function DocsTable(props: ComponentProps<'table'>) {
    return (
        <div className="table-scroll overflow-x-auto my-6 -mx-1 p-1">
            <table {...props} className={cn('sketch-frame m-0 wrap-normal', props.className)} />
        </div>
    );
}

export function CodeBlock({ children, ...props }: ComponentProps<'pre'>) {
    const classes = (isValidElement<ComponentProps<'code'>>(children) && children.props.className) || props.className;
    const language = classes?.match(/\blanguage-(\S+)/)?.[1];
    if (language === 'mermaid') return <Diagram>{children}</Diagram>;
    return (
        <CodeExample {...props} language={language} lineNumbers frameClassName="my-7 [.install-command_&]:my-0">
            {children}
        </CodeExample>
    );
}

// # Layout
export interface DocsNavigationItem {
    url: string;
    title: string;
    section?: string;
    icon?: DocumentationIcon;
    sectionIcon?: DocumentationIcon;
}

export interface DocsLayoutProps {
    children: ReactNode;
    navigation?: readonly DocsNavigationItem[];
    currentPath?: string;
    link?: ComponentType<Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { to: string }>;
    home?: { href: string; title: string };
    logo?: ReactNode;
    github?: string;
    actions?: ReactNode;
    renderHeader?: (controls: ReactNode) => ReactNode;
    edit?: string | (() => void);
    updated?: string;
    variant?: 'platform' | 'library' | 'solution';
    className?: string;
}

export const docsComponents = { a: Anchor, pre: CodeBlock, table: DocsTable, DocsTabs };

export function useGuidePath() {
    const pathname = useContext(PathContext);
    return pathname?.replace(/\/index\.html$|\.html$|\/+$/u, '') || '/';
}

function PageAnchor({ to, ...props }: Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { to: string }) {
    return <Anchor href={to} {...props} />;
}

function CustomHeader({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const header = ref.current;
        const layout = header?.parentElement;
        if (!header || !layout) return;
        const resize = () => layout.style.setProperty('--header-height', `${header.offsetHeight}px`);
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(header);
        return () => {
            observer.disconnect();
            layout.style.removeProperty('--header-height');
        };
    }, []);
    return (
        <div className="docs-header" ref={ref}>
            {children}
        </div>
    );
}

export function DocsLayout({
    navigation,
    currentPath: suppliedPath,
    home,
    logo,
    github,
    actions,
    renderHeader,
    edit,
    updated,
    link: PageLink = PageAnchor,
    variant = 'platform',
    children,
    className
}: DocsLayoutProps) {
    const path = useGuidePath();
    const currentPath = suppliedPath ?? path;
    const [menu, setMenu] = useState<{ path?: string }>();
    const open = menu !== undefined && menu.path === currentPath;
    const index = navigation?.findIndex((item) => item.url === currentPath) ?? -1;
    const controls = (
        <div className="docs-controls flex items-center gap-2">
            {actions}
            {Boolean(navigation?.length) && (
                <button
                    type="button"
                    className="min-[801px]:hidden"
                    aria-label="Documentation navigation"
                    aria-expanded={open}
                    onClick={() => setMenu(open ? undefined : { path: currentPath })}
                >
                    {open ? <X /> : <ListTree />}
                </button>
            )}
        </div>
    );
    return (
        <div
            className={cn('documentation relative isolate min-h-dvh bg-background text-foreground', className)}
            data-variant={variant}
        >
            {renderHeader ? (
                <CustomHeader>{renderHeader(controls)}</CustomHeader>
            ) : (
                <header className="sticky top-0 z-1 flex h-(--header-height) items-center gap-4.5 px-7 max-[641px]:gap-2 max-[641px]:px-4">
                    <PageLink
                        className="mr-auto flex items-center gap-2 text-[20px] font-semibold tracking-[-.04em] max-[641px]:text-[17px]"
                        to={home?.href ?? navigation?.[0]?.url ?? '/'}
                    >
                        {logo}
                        {home?.title ?? 'Documentation'}
                    </PageLink>
                    {controls}
                    {github && (
                        <a
                            className="flex items-center"
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub (opens in a new tab)"
                        >
                            <GitHubIcon width={20} height={20} />
                        </a>
                    )}
                </header>
            )}
            {navigation ? (
                <main
                    className={cn(
                        'reader grid min-h-[calc(100dvh-var(--header-height))] gap-10 px-7',
                        'grid-cols-[minmax(0,640px)] max-[801px]:justify-center max-[801px]:gap-0 max-[801px]:px-5',
                        'min-[801px]:grid-cols-[180px_minmax(0,1fr)] min-[1101px]:grid-cols-[1fr_minmax(0,640px)_1fr]'
                    )}
                >
                    {navigation.length > 0 && (
                        <Sidebar
                            pages={navigation}
                            index={index}
                            link={PageLink}
                            open={open}
                            onNavigate={() => setMenu(undefined)}
                        />
                    )}
                    <Article
                        key={currentPath}
                        pages={navigation}
                        index={index}
                        link={PageLink}
                        edit={edit}
                        updated={updated}
                    >
                        {children}
                    </Article>
                </main>
            ) : (
                children
            )}
        </div>
    );
}

function PageIcon({ icon = 'book', size = 16 }: { icon?: DocumentationIcon; size?: number }) {
    const Icon = typeof icon === 'string' ? (sidebarIcons[icon] ?? BookOpen) : icon;
    return <Icon size={size} aria-hidden />;
}

type NavigationProps = {
    pages: readonly DocsNavigationItem[];
    index: number;
    link: NonNullable<DocsLayoutProps['link']>;
};

function Sidebar({
    pages,
    index,
    link: PageLink,
    open,
    onNavigate
}: NavigationProps & { open: boolean; onNavigate: () => void }) {
    const sections = [];
    let links = [];
    for (const [i, item] of pages.entries()) {
        links.push(
            <PageLink
                className={cn(
                    'flex min-h-8 items-center gap-2 pl-3.5 max-[801px]:px-2',
                    'border-l [border-left-style:solid] border-border -outline-offset-2 aria-[current=page]:border-primary'
                )}
                onClick={onNavigate}
                key={item.url}
                to={item.url}
                aria-current={i === index ? 'page' : undefined}
            >
                <PageIcon icon={item.icon} />
                {item.title}
            </PageLink>
        );
        const { section } = item;
        if (i + 1 < pages.length && pages[i + 1].section === section) continue;
        sections.push(
            <div key={item.url} role="group" aria-label={section}>
                {section && (
                    <span className="mt-1.5 mb-2.5 flex items-center gap-2 text-[12px] max-[801px]:mb-1">
                        {item.sectionIcon && <PageIcon icon={item.sectionIcon} size={14} />}
                        {section}
                    </span>
                )}
                {links}
            </div>
        );
        links = [];
    }
    return (
        <nav
            className={cn(
                'sticky top-(--header-height) grid gap-4.5 self-start overflow-auto text-[14px] text-muted-foreground',
                'max-h-[calc(100dvh-var(--header-height)-24px)] [scrollbar-width:none] min-[801px]:max-w-60',
                'max-[801px]:z-1 max-[801px]:flex-wrap max-[801px]:gap-y-2 max-[801px]:bg-background',
                open ? 'max-[801px]:flex' : 'max-[801px]:hidden'
            )}
            aria-label="Documentation"
        >
            {sections}
        </nav>
    );
}

const pageLink =
    'inline-flex items-center gap-1.5 rounded-[10px] bg-muted px-2.5 py-[5px] font-medium text-foreground no-underline hover:bg-border';
const editLink =
    'ml-auto inline-flex size-auto items-center gap-1 p-0 text-foreground underline underline-offset-[3px] hover:text-primary [&_svg]:size-3';

function Article({
    pages,
    index,
    link: PageLink,
    children,
    updated,
    edit
}: NavigationProps & Pick<DocsLayoutProps, 'children' | 'updated' | 'edit'>) {
    const page = pages[index];
    const previous = pages[index - 1];
    const next = page && pages[index + 1];
    const editLabel = (
        <>
            Edit this page <ExternalLink size={12} aria-hidden />
        </>
    );
    return (
        <article
            className={cn(
                'min-w-0 w-full max-w-[640px] justify-self-center min-[801px]:col-start-2',
                'py-18 max-[801px]:pt-11 text-[18px] leading-[1.78] wrap-anywhere text-muted-foreground'
            )}
        >
            {page?.section && (
                <div className="flex items-center justify-center gap-2.5 text-[12px] leading-5 font-medium tracking-[.08em] text-foreground uppercase">
                    <PageIcon icon={page.sectionIcon ?? page.icon} size={18} />
                    {page.section}
                </div>
            )}
            {children}
            {(previous || next || updated || edit) && (
                <footer className="mt-16 text-[14px] leading-5">
                    <div className="flex flex-wrap items-center gap-3">
                        {previous && (
                            <PageLink
                                className={pageLink}
                                to={previous.url}
                                rel="prev"
                                aria-label={`Previous: ${previous.title}`}
                            >
                                <ArrowLeft size={16} aria-hidden /> Previous
                            </PageLink>
                        )}
                        {next && (
                            <PageLink
                                className={`${pageLink} ml-auto`}
                                to={next.url}
                                rel="next"
                                aria-label={`Next: ${next.title}`}
                            >
                                Next <ArrowRight size={16} aria-hidden />
                            </PageLink>
                        )}
                    </div>
                    {(updated || edit) && (
                        <div className="mt-[13px] flex flex-wrap items-center gap-3 border-t border-border pt-3">
                            {updated && (
                                <span>
                                    Last updated:{' '}
                                    <time dateTime={updated}>
                                        {new Date(updated).toLocaleDateString('en-US', {
                                            dateStyle: 'medium',
                                            timeZone: 'UTC'
                                        })}
                                    </time>
                                </span>
                            )}
                            {typeof edit === 'string' ? (
                                <a className={editLink} href={edit}>
                                    {editLabel}
                                </a>
                            ) : (
                                edit && (
                                    <button className={editLink} type="button" onClick={edit}>
                                        {editLabel}
                                    </button>
                                )
                            )}
                        </div>
                    )}
                </footer>
            )}
        </article>
    );
}
