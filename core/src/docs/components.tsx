import {
    isValidElement,
    useEffect,
    useRef,
    useState,
    type ComponentProps,
    type ComponentPropsWithoutRef,
    type ComponentType,
    type ElementType,
    type ReactNode
} from 'react';
import {
    ArrowLeft,
    ArrowRight,
    Bell,
    BookOpen,
    Check,
    Clipboard,
    ExternalLink,
    FileText,
    Folder,
    Github,
    Heart,
    House,
    Link,
    ListTree,
    Moon,
    Palette,
    Pencil,
    Search,
    Settings,
    Star,
    Sun,
    Terminal,
    Type,
    Workflow,
    X
} from 'lucide-react';
import { cn } from '../utils.js';
import { Diagram } from './diagram.js';
import { guidePath } from './path.js';

// # Pages
export const sidebarIcons = {
    bell: Bell,
    book: BookOpen,
    file: FileText,
    folder: Folder,
    heart: Heart,
    house: House,
    link: Link,
    moon: Moon,
    palette: Palette,
    pencil: Pencil,
    search: Search,
    settings: Settings,
    star: Star,
    sun: Sun,
    terminal: Terminal,
    type: Type,
    workflow: Workflow
};

type DocumentationIcon = keyof typeof sidebarIcons | ComponentType<{ size: number }>;

export interface DocumentModule {
    frontmatter: {
        title: string;
        section?: string;
        order?: number;
        description?: string;
        icon?: DocumentationIcon;
        sectionIcon?: DocumentationIcon;
        updated?: string;
    };
    toc?: { title: ReactNode; url: string; depth: number }[];
    structuredData?: { contents: { content: string }[]; headings: { content: string }[] };
    default: ComponentType<{ components?: Record<string, ElementType> }>;
}

export interface DocumentationPage extends Omit<DocumentModule, 'default'> {
    url: string;
    section: string;
    source?: string;
    text?: string;
    default?: DocumentModule['default'];
}

export function createPages(files: Record<string, DocumentModule>, base = '/docs') {
    const paths = new Set<string>();
    const prefix = base.replace(/\/$/, '');
    const pages = Object.entries(files)
        .map(([file, doc]) => {
            const source = file.replace(/^\.?\//, '');
            const path = guidePath(source);
            const url = `${prefix}/${path}`.replace(/\/$/, '') || '/';
            if (!doc.frontmatter?.title) throw new Error(`Missing title: ${file}`);
            if (paths.has(url)) throw new Error(`Duplicate document: ${url}`);
            paths.add(url);
            const data = doc.structuredData;
            const text = [
                doc.frontmatter.title,
                doc.frontmatter.description,
                ...(data?.headings.map((item) => item.content) ?? []),
                ...(data?.contents.map((item) => item.content) ?? [])
            ]
                .join(' ')
                .toLowerCase();
            const folder = source.split('/')[0].replace(/[-_]+/g, ' ');
            const section =
                doc.frontmatter.section ??
                (source.includes('/') ? folder.charAt(0).toUpperCase() + folder.slice(1) : 'Guide');
            return { ...doc, url, text, source, section };
        })
        .sort(
            (a, b) =>
                (a.frontmatter.order ?? Infinity) - (b.frontmatter.order ?? Infinity) || a.url.localeCompare(b.url)
        );
    const groups = new Map<string, typeof pages>();
    for (const page of pages) {
        const group = groups.get(page.section);
        if (group) group.push(page);
        else groups.set(page.section, [page]);
    }
    return Array.from(groups.values()).flat();
}

// # Landing
type LandingProps = { children: ReactNode; className?: string };

export function Landing({ children, className }: LandingProps) {
    return (
        <main
            className={cn(
                'landing @container m-auto grid grid-cols-1 w-[min(1390px,100%-48px)]',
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
        <div className={cn('install-command max-w-[450px]', className)}>
            <CodeBlock>
                <code>{children}</code>
            </CodeBlock>
        </div>
    );
}

export function GuideCard({ href, children, className }: LandingProps & { href: string }) {
    return (
        <a
            className={cn(
                'guide-card flex min-w-0 max-w-[450px] flex-[1_1_340px] flex-col gap-3',
                'rounded-[18px] p-[clamp(22px,2vw,32px)] text-pretty',
                className
            )}
            href={href}
        >
            {children}
        </a>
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
function Table(props: ComponentProps<'table'>) {
    return (
        <div className="table-scroll overflow-x-auto my-6 -mx-1 p-1">
            <table {...props} className={cn('sketch-frame', props.className)} />
        </div>
    );
}

export function CodeBlock({ children, ...props }: ComponentProps<'pre'>) {
    const classes = (isValidElement<ComponentProps<'code'>>(children) && children.props.className) || props.className;
    const language = classes?.match(/\blanguage-(\S+)/)?.[1];
    if (language === 'mermaid') return <Diagram>{children}</Diagram>;
    return (
        <CodeExample {...props} language={language}>
            {children}
        </CodeExample>
    );
}

function CodeExample({ language, children, ...props }: ComponentProps<'pre'> & { language?: string }) {
    const block = useRef<HTMLPreElement>(null);
    const [status, setStatus] = useState('Copy');
    const reset = useRef<number | undefined>(undefined);
    useEffect(() => () => window.clearTimeout(reset.current), []);
    async function copy() {
        const element = block.current;
        if (!element) return;
        let result: string;
        try {
            await navigator.clipboard.writeText(element.textContent ?? '');
            result = 'Copied';
        } catch {
            result = 'Copy failed';
        }
        if (block.current !== element) return;
        setStatus(result);
        window.clearTimeout(reset.current);
        reset.current = window.setTimeout(() => setStatus('Copy'), 2000);
    }
    return (
        <div className="code-block sketch-frame my-7 rounded-lg bg-muted [.install-command_&]:my-0">
            {language && <span className="absolute top-0 left-4 text-[12px] leading-[42px]">{language}</span>}
            <button
                className="absolute right-1 top-[3px] [.install-command_&]:right-2 [.install-command_&]:top-[9px]"
                type="button"
                onClick={copy}
                aria-label={status}
                title={status}
            >
                {status === 'Copied' ? <Check /> : status === 'Copy failed' ? <X /> : <Clipboard />}
            </button>
            <pre {...props} ref={block}>
                {children}
            </pre>
        </div>
    );
}

// # Layout props
interface LayoutProps {
    className?: string;
    variant?: 'platform' | 'library' | 'solution';
    pages: readonly DocumentationPage[];
    search?: boolean;
    home?: { href: string; title: string };
    logo?: ReactNode;
    github?: string;
    headerActions?: ReactNode;
    renderHeader?: (controls: ReactNode) => ReactNode;
    link?: 'a' | ComponentType<ComponentPropsWithoutRef<'a'>>;
}

export interface DocumentationProps extends LayoutProps {
    pathname: string;
    children?: (components: Record<string, ElementType>) => ReactNode;
    components?: Record<string, ElementType>;
    editPage?: (source: string) => string | (() => void);
}

// # Search
export function SearchDocs({ pages, link: PageLink = 'a' }: Pick<LayoutProps, 'pages' | 'link'>) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState<string | null>(null);
    const term = query?.trim().toLowerCase();
    const matches = term
        ? pages.filter((item) => (item.text ?? item.frontmatter.title).toLowerCase().includes(term))
        : pages;
    function open() {
        setQuery('');
        dialog.current?.showModal();
    }
    return (
        <>
            <button type="button" className="search-trigger" aria-label="Search docs" onClick={open}>
                <Search />
                <span>Search docs</span>
            </button>
            <dialog
                className="mx-auto mt-[12vh] max-h-[80dvh] w-[min(540px,92vw)] rounded-xl"
                ref={dialog}
                aria-label="Search docs"
                onClose={() => setQuery(null)}
            >
                <div className="flex items-center">
                    <input
                        autoFocus
                        type="search"
                        aria-label="Search docs"
                        placeholder="Search docs"
                        className="min-w-0 flex-1 p-2.5"
                        value={query ?? ''}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
                        <X />
                    </button>
                </div>
                {query !== null &&
                    matches.map((item) => (
                        <PageLink key={item.url} href={item.url} onClick={() => dialog.current?.close()}>
                            {item.frontmatter.title}
                        </PageLink>
                    ))}
                {query !== null && !matches.length && <span role="status">No results</span>}
            </dialog>
        </>
    );
}

// # Layout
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
        <div className="docs-header" data-docs-unstyled="" ref={ref}>
            {children}
        </div>
    );
}

export function DocsLayout({
    pages,
    home,
    logo,
    github,
    headerActions,
    renderHeader,
    search = true,
    link: PageLink = 'a',
    variant = 'platform',
    children,
    className
}: LayoutProps & { children: ReactNode }) {
    const controls = (
        <div className="docs-controls flex items-center gap-2">
            {search && <SearchDocs pages={pages} link={PageLink} />}
            {headerActions}
        </div>
    );
    return (
        <div className={cn('documentation', className)} data-variant={variant}>
            {renderHeader ? (
                <CustomHeader>{renderHeader(controls)}</CustomHeader>
            ) : (
                <header className="sticky top-0 z-1 flex h-(--header-height) items-center gap-4.5 px-7 max-[641px]:gap-2 max-[641px]:px-4">
                    <PageLink
                        className="mr-auto flex items-center gap-2 text-[20px] font-semibold tracking-[-.04em] max-[641px]:text-[17px]"
                        href={home?.href ?? pages[0]?.url ?? '/'}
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
                            <Github size={20} />
                        </a>
                    )}
                </header>
            )}
            {children}
        </div>
    );
}

// # Reader
export function Documentation({ pathname, components, editPage, children, ...layout }: DocumentationProps) {
    const { pages, link } = layout;
    const url = pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
    const index = pages.findIndex((page) => page.url === url);
    const [menuPage, setMenuPage] = useState<string>();
    const open = menuPage === url;
    const actions = (
        <>
            {layout.headerActions}
            {index !== -1 && (
                <button
                    type="button"
                    className="docs-menu"
                    aria-label="Documentation navigation"
                    aria-expanded={open}
                    onClick={() => setMenuPage(open ? undefined : url)}
                >
                    {open ? <X /> : <ListTree />}
                </button>
            )}
        </>
    );
    return (
        <DocsLayout {...layout} headerActions={actions}>
            {index === -1 ? (
                <main>
                    <article>
                        <h1>Page not found</h1>
                    </article>
                </main>
            ) : (
                <Reader
                    pages={pages}
                    index={index}
                    link={link}
                    components={components}
                    editPage={editPage}
                    open={open}
                    onNavigate={() => setMenuPage(undefined)}
                >
                    {children}
                </Reader>
            )}
        </DocsLayout>
    );
}

function PageIcon({ icon = 'book', size = 16 }: { icon?: DocumentationIcon; size?: number }) {
    const Icon = typeof icon === 'string' ? (sidebarIcons[icon] ?? BookOpen) : icon;
    return <Icon size={size} aria-hidden />;
}

type NavigationProps = Pick<LayoutProps, 'pages' | 'link'> & { index: number; open: boolean; onNavigate: () => void };

function Sidebar({ pages, index, link: PageLink = 'a', open, onNavigate }: NavigationProps) {
    const sections = [];
    let links = [];
    for (const [i, item] of pages.entries()) {
        links.push(
            <PageLink
                className="flex min-h-8 items-center gap-2 pl-3.5 max-[801px]:px-2"
                onClick={onNavigate}
                key={item.url}
                href={item.url}
                aria-current={i === index ? 'page' : undefined}
            >
                <PageIcon icon={item.frontmatter.icon} />
                {item.frontmatter.title}
            </PageLink>
        );
        const { section } = item;
        if (pages[i + 1]?.section === section) continue;
        sections.push(
            <div key={section} role="group" aria-label={section}>
                <span className="mt-1.5 mb-2.5 flex items-center gap-2 text-[12px] max-[801px]:mb-1">
                    {item.frontmatter.sectionIcon && <PageIcon icon={item.frontmatter.sectionIcon} size={14} />}
                    {section}
                </span>
                {links}
            </div>
        );
        links = [];
    }
    return (
        <nav
            className={cn(
                'sticky top-(--header-height) grid gap-4.5 self-start overflow-auto text-[14px] max-[801px]:flex-wrap max-[801px]:gap-y-2',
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

function Reader({
    pages,
    index,
    link,
    open,
    onNavigate,
    components,
    children,
    editPage
}: NavigationProps & Pick<DocumentationProps, 'components' | 'editPage' | 'children'>) {
    const PageLink = link ?? 'a';
    const page = pages[index];
    const { default: Content, frontmatter } = page;
    const previous = pages[index - 1];
    const next = pages[index + 1];
    const { updated } = frontmatter;
    const edit = page.source ? editPage?.(page.source) : undefined;
    const elements = { pre: CodeBlock, table: Table, a: PageLink, ...components };
    const editLabel = (
        <>
            Edit this page <ExternalLink size={12} aria-hidden />
        </>
    );
    useEffect(() => {
        let hash = location.hash.slice(1);
        if (!hash) return;
        try {
            hash = decodeURIComponent(hash);
        } catch {
            // Keep malformed fragments as literal IDs.
        }
        document.getElementById(hash)?.scrollIntoView();
    }, [page.url]);
    return (
        <main className="reader grid gap-10 px-7 max-[801px]:gap-0 max-[801px]:px-5">
            <Sidebar pages={pages} index={index} link={link} open={open} onNavigate={onNavigate} />
            <article key={page.url}>
                <div className="section-name flex items-center justify-center gap-2.5 uppercase tracking-[.08em]">
                    <PageIcon icon={frontmatter.sectionIcon ?? frontmatter.icon} size={18} />
                    {page.section}
                </div>
                <h1>{frontmatter.title}</h1>
                {frontmatter.description && <p>{frontmatter.description}</p>}
                {children ? children(elements) : Content && <Content components={elements} />}
                <footer className="mt-16 text-[14px] leading-5">
                    <div className="flex flex-wrap items-center gap-3">
                        {previous && (
                            <PageLink
                                className={pageLink}
                                href={previous.url}
                                rel="prev"
                                aria-label={`Previous: ${previous.frontmatter.title}`}
                            >
                                <ArrowLeft size={16} aria-hidden /> Previous
                            </PageLink>
                        )}
                        {next && (
                            <PageLink
                                className={`${pageLink} ml-auto`}
                                href={next.url}
                                rel="next"
                                aria-label={`Next: ${next.frontmatter.title}`}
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
            </article>
        </main>
    );
}
