import { isValidElement, useEffect, useMemo, useRef, useState, type ComponentProps, type ComponentType, type ElementType, type ReactNode } from 'react';
import {
    ArrowLeft, ArrowRight, Bell, BookOpen, Check, Clipboard, ExternalLink, FileText, Folder, Github, Heart,
    House, Link, Moon, Palette, Pencil, Search, Settings, Star, Sun, Terminal, Type, Workflow, X
} from 'lucide-react';
import { Diagram } from './diagram.js';
import { guidePath } from './path.js';

export const sidebarIcons = {
    bell: Bell, book: BookOpen, file: FileText, folder: Folder, heart: Heart, house: House,
    link: Link, moon: Moon, palette: Palette, pencil: Pencil, search: Search, settings: Settings,
    star: Star, sun: Sun, terminal: Terminal, type: Type, workflow: Workflow
};

export interface DocumentModule {
    frontmatter: {
        title: string;
        section?: string;
        order?: number;
        description?: string;
        icon?: keyof typeof sidebarIcons;
        updated?: string;
    };
    toc?: { title: ReactNode; url: string; depth: number }[];
    structuredData?: { contents: { content: string }[]; headings: { content: string }[] };
    default: ComponentType<{ components?: Record<string, ElementType> }>;
}

export function createPages(files: Record<string, DocumentModule>, base = '/docs') {
    const paths = new Set<string>();
    const prefix = base.replace(/\/$/, '');
    const pages = Object.entries(files).map(([file, doc]) => {
        const source = file.replace(/^\.?\//, '');
        const path = guidePath(source);
        const url = `${prefix}/${path}`.replace(/\/$/, '') || '/';
        if (!doc.frontmatter?.title) throw new Error(`Missing title: ${file}`);
        if (paths.has(url)) throw new Error(`Duplicate document: ${url}`);
        paths.add(url);
        const data = doc.structuredData;
        const text = [doc.frontmatter.title, doc.frontmatter.description,
            ...data?.headings.map(item => item.content) ?? [],
            ...data?.contents.map(item => item.content) ?? []].join(' ').toLowerCase();
        const folder = source.split('/')[0].replace(/[-_]+/g, ' ');
        const section = doc.frontmatter.section ?? (source.includes('/')
            ? folder.charAt(0).toUpperCase() + folder.slice(1)
            : 'Guide');
        return { ...doc, url, text, source, section };
    }).sort((a, b) => (a.frontmatter.order ?? Infinity) - (b.frontmatter.order ?? Infinity)
        || a.url.localeCompare(b.url));
    return Array.from(groupSections(pages).values()).flat();
}

function groupSections<T extends { section: string }>(pages: T[]) {
    const groups = new Map<string, T[]>();
    for (const page of pages) {
        const group = groups.get(page.section);
        if (group) group.push(page);
        else groups.set(page.section, [page]);
    }
    return groups;
}

export function Landing({ children }: { children: ReactNode }) {
    return <main className="ll-landing">{children}</main>;
}

export function Hero({ children }: { children: ReactNode }) {
    return <section className="ll-hero">{children}</section>;
}

export function InstallCommand({ children }: { children: string }) {
    return <div className="ll-command">
        <CodeBlock><code>{children}</code></CodeBlock>
    </div>;
}

export function GuideCard({ href, children }: { href: string; children: ReactNode }) {
    return <a className="ll-guide" href={href}>{children}</a>;
}

type GuideCardsProps = { children: ReactNode; guides?: never } | {
    children?: never;
    guides: readonly { href: string; title: string; description: ReactNode; illustration: ReactNode }[];
};

export function GuideCards({ children, guides }: GuideCardsProps) {
    return <nav className="ll-guides" aria-label="Guides">
        {guides ? guides.map(({ href, title, description, illustration }) =>
            <GuideCard key={href} href={href}>
                {illustration}
                <strong>{title}</strong>
                {description}
            </GuideCard>) : children}
    </nav>;
}

function Table(props: ComponentProps<'table'>) {
    return <div className="ll-table"><table {...props} /></div>;
}

export function CodeBlock({ children, ...props }: ComponentProps<'pre'>) {
    const classes = (isValidElement<ComponentProps<'code'>>(children) && children.props.className) || props.className;
    const language = classes?.match(/\blanguage-(\S+)/)?.[1];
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
    if (language === 'mermaid') return <Diagram>{children}</Diagram>;
    return <div className="ll-example">
        {language && <span>{language}</span>}
        <button type="button" onClick={copy} aria-label={status} title={status}>
            {status === 'Copied' ? <Check /> : status === 'Copy failed' ? <X /> : <Clipboard />}
        </button>
        <pre {...props} ref={block}>{children}</pre>
    </div>;
}

interface LayoutProps {
    variant?: 'platform' | 'library' | 'solution';
    pages: ReturnType<typeof createPages>;
    home?: { href: string; title: string };
    logo?: ReactNode;
    github?: string;
}

export interface DocumentationProps extends LayoutProps {
    pathname: string;
    components?: Record<string, ElementType>;
    editPage?: (source: string) => string | (() => void);
}

function SearchDocs({ pages }: Pick<LayoutProps, 'pages'>) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState('');
    const term = query.trim().toLowerCase();
    const matches = term ? pages.filter(item => item.text.includes(term)) : pages;
    return <>
        <button className="ll-search" aria-label="Search docs" onClick={() => dialog.current?.showModal()}>
            <Search /><span>Search docs</span>
        </button>
        <dialog ref={dialog} aria-label="Search docs" onClose={() => setQuery('')}>
            <div>
                <input autoFocus type="search" aria-label="Search docs" placeholder="Search docs" value={query}
                    onChange={event => setQuery(event.target.value)} />
                <button aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
            </div>
            {matches.map(item => <a key={item.url} href={item.url}>{item.frontmatter.title}</a>)}
            {!matches.length && <span role="status">No results</span>}
        </dialog>
    </>;
}

export function DocsLayout({ pages, home, logo, github, variant = 'platform', children }: LayoutProps & { children: ReactNode }) {
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        try {
            return typeof window !== 'undefined' && localStorage.getItem('ll-theme') === 'light' ? 'light' : 'dark';
        } catch {
            return 'dark';
        }
    });
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    function toggleTheme() {
        setTheme(nextTheme);
        try {
            localStorage.setItem('ll-theme', nextTheme);
        } catch {
            // Keep the theme in memory when storage is unavailable.
        }
    }
    return <div className="ll-docs" data-theme={theme} data-variant={variant}>
        <header>
            <a href={home?.href ?? pages[0]?.url ?? '/'}>{logo}{home?.title ?? 'Documentation'}</a>
            <SearchDocs pages={pages} />
            {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                <Github size={20} />
            </a>}
            <button aria-label={`Switch to ${nextTheme} theme`} onClick={toggleTheme}>
                {nextTheme === 'dark' ? <Moon /> : <Sun />}
            </button>
        </header>
        {children}
    </div>;
}

export function Documentation({ pathname, components, editPage, ...layout }: DocumentationProps) {
    const { pages } = layout;
    const url = pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/';
    const index = pages.findIndex(page => page.url === url);
    return <DocsLayout {...layout}>
        {index === -1
            ? <main><article><h1>Page not found</h1></article></main>
            : <Reader pages={pages} index={index} components={components} editPage={editPage} />}
    </DocsLayout>;
}

function PageIcon({ icon = 'book', size = 16 }: { icon?: keyof typeof sidebarIcons; size?: number }) {
    const Icon = sidebarIcons[icon] ?? sidebarIcons.book;
    return <Icon size={size} aria-hidden />;
}

function Reader({ pages, index, components, editPage }:
    Pick<DocumentationProps, 'pages' | 'components' | 'editPage'> & { index: number }) {
    const page = pages[index];
    const { default: Content, frontmatter } = page;
    const previous = pages[index - 1];
    const next = pages[index + 1];
    const { updated } = frontmatter;
    const edit = editPage?.(page.source);
    const editLabel = <>Edit this page <ExternalLink size={12} aria-hidden /></>;
    const sections = useMemo(() => groupSections(pages), [pages]);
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
    return <main className="ll-reader">
        <nav aria-label="Documentation">
            {Array.from(sections, ([section, items]) =>
                <div key={section} role="group" aria-label={section}>
                    <span>{section}</span>
                    {items.map(item =>
                        <a key={item.url} href={item.url} aria-current={item === page ? 'page' : undefined}>
                            <PageIcon icon={item.frontmatter.icon} />{item.frontmatter.title}
                        </a>)}
                </div>)}
        </nav>
        <article key={page.url}>
            <div className="ll-section"><PageIcon icon={frontmatter.icon} size={18} />{page.section}</div>
            <h1>{frontmatter.title}</h1>
            {frontmatter.description && <p>{frontmatter.description}</p>}
            <Content components={{ pre: CodeBlock, table: Table, ...components }} />
            <footer>
                <div className="ll-pagination">
                    {previous && <a href={previous.url} rel="prev" aria-label={`Previous: ${previous.frontmatter.title}`}>
                        <ArrowLeft size={16} aria-hidden /> Previous
                    </a>}
                    {next && <a href={next.url} rel="next" aria-label={`Next: ${next.frontmatter.title}`}>
                        Next <ArrowRight size={16} aria-hidden />
                    </a>}
                </div>
                {(updated || edit) && <div className="ll-meta">
                    {updated && <span>Last updated: <time dateTime={updated}>
                        {new Date(updated).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}
                    </time></span>}
                    {typeof edit === 'string' ? <a href={edit}>{editLabel}</a> :
                        edit && <button type="button" onClick={edit}>{editLabel}</button>}
                </div>}
            </footer>
        </article>
    </main>;
}
