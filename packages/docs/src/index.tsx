import { isValidElement, useEffect, useRef, useState, type ComponentProps, type ComponentType, type ElementType, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Clipboard, ExternalLink, Github, Moon, Search, Sun, X } from 'lucide-react';
import { Contours, Guide, icons } from './landing.js';

export interface DocumentModule {
    frontmatter: {
        title: string;
        section?: string;
        order?: number;
        description?: string;
        layout?: 'home';
        icon?: keyof typeof icons;
        updated?: string;
    };
    toc: { title: ReactNode; url: string; depth: number }[];
    structuredData?: { contents: { content: string }[]; headings: { content: string }[] };
    default: ComponentType<{ components?: Record<string, ElementType> }>;
}

export function createPages(files: Record<string, DocumentModule>, base = '/docs') {
    const paths = new Set<string>();
    return Object.entries(files).map(([file, doc]) => {
        const source = file.replace(/^\.?\//, '');
        const path = source.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
        const url = `${base.replace(/\/$/, '')}/${path}`.replace(/\/$/, '') || '/';
        if (!doc.frontmatter?.title) throw new Error(`Missing title: ${file}`);
        if (paths.has(url)) throw new Error(`Duplicate document: ${url}`);
        paths.add(url);
        const data = doc.structuredData;
        const text = [doc.frontmatter.title, doc.frontmatter.description,
            ...data?.headings.map(item => item.content) ?? [],
            ...data?.contents.map(item => item.content) ?? []].join(' ').toLowerCase();
        return { ...doc, url, text, source, section: doc.frontmatter.section ?? 'Guide' };
    }).sort((a, b) => (a.frontmatter.order ?? Infinity) - (b.frontmatter.order ?? Infinity)
        || a.url.localeCompare(b.url));
}

function Table(props: ComponentProps<'table'>) {
    return <div className="ll-table"><table {...props} /></div>;
}

function CodeBlock({ children, ...props }: ComponentProps<'pre'>) {
    const classes = isValidElement<ComponentProps<'code'>>(children) ? children.props.className : props.className;
    const language = classes?.match(/\blanguage-(\S+)/)?.[1];
    const block = useRef<HTMLPreElement>(null);
    const [status, setStatus] = useState('Copy');
    async function copy() {
        try {
            await navigator.clipboard.writeText(block.current?.textContent ?? '');
            setStatus('Copied');
        } catch {
            setStatus('Copy failed');
        }
    }
    return <div className="ll-example">
        {language && <span>{language}</span>}
        <ChevronRight size={16} aria-hidden />
        <button type="button" onClick={copy} onBlur={() => setStatus('Copy')} aria-label={status} title={status}>
            {status === 'Copied' ? <Check /> : status === 'Copy failed' ? <X /> : <Clipboard />}
        </button>
        <pre {...props} ref={block}>{children}</pre>
    </div>;
}

export interface DocumentationProps {
    pages: ReturnType<typeof createPages>;
    pathname: string;
    components?: Record<string, ElementType>;
    logo?: ReactNode;
    homeTitle?: ReactNode;
    github?: string;
    editPage?: (source: string) => string | (() => void);
}

function SearchDocs({ pages }: Pick<DocumentationProps, 'pages'>) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState('');
    const matches = pages.filter(item => item.text.includes(query.trim().toLowerCase()));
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

export function Documentation({ pages, pathname, components, logo, homeTitle, github, editPage }: DocumentationProps) {
    const [light, setLight] = useState(() => typeof window !== 'undefined' && localStorage.getItem('ll-theme') === 'light');
    const index = pages.findIndex(page => page.url === (pathname.replace(/\/+$/, '') || '/'));
    const page = pages[index];
    if (!page) return <p>Page not found.</p>;
    const home = pages.find(item => item.frontmatter.layout === 'home');
    const { default: Content, frontmatter } = page;
    const content = <>
        <h1>{page === home ? homeTitle ?? frontmatter.title : frontmatter.title}</h1>
        {frontmatter.description && <p>{frontmatter.description}</p>}
        <Content components={{ pre: CodeBlock, table: Table, Guide, ...components }} />
    </>;
    return <div className="ll-docs" data-theme={light ? 'light' : 'dark'} data-layout={frontmatter.layout}>
        <header>
            <a href={(home ?? pages[0]).url}>{logo}{home?.frontmatter.title ?? 'Documentation'}</a>
            <SearchDocs pages={pages} />
            {github && <a href={github} aria-label="GitHub"><Github size={20} /></a>}
            <button aria-label={`Switch to ${light ? 'dark' : 'light'} theme`} onClick={() => {
                setLight(!light);
                localStorage.setItem('ll-theme', light ? 'dark' : 'light');
            }}>{light ? <Moon /> : <Sun />}</button>
        </header>
        {page === home ? <main className="ll-home"><Contours />{content}</main> :
            <Reader pages={pages} index={index} editPage={editPage}>{content}</Reader>}
    </div>;
}

function PageIcon({ page, size = 16 }: { page: DocumentationProps['pages'][number]; size?: number }) {
    const Icon = icons[page.frontmatter.icon ?? 'book'] ?? icons.book;
    return <Icon size={size} aria-hidden />;
}

function Reader({ pages, index, children, editPage }: {
    pages: DocumentationProps['pages']; index: number; children: ReactNode; editPage?: DocumentationProps['editPage'];
}) {
    const page = pages[index];
    const previous = pages[index - 1];
    const next = pages[index + 1];
    const updated = page.frontmatter.updated;
    const edit = editPage?.(page.source);
    const editLabel = <>Edit this page <ExternalLink size={12} aria-hidden /></>;
    const sections = new Map<string, typeof pages>();
    for (const item of pages) {
        if (item.frontmatter.layout === 'home') continue;
        const group = sections.get(item.section);
        if (group) group.push(item);
        else sections.set(item.section, [item]);
    }
    useEffect(() => {
        const hash = location.hash.slice(1);
        if (!hash) return;
        try {
            document.getElementById(decodeURIComponent(hash))?.scrollIntoView();
        } catch {
            document.getElementById(hash)?.scrollIntoView();
        }
    }, [page.url]);
    return <main className="ll-reader">
        <nav aria-label="Documentation">
            {Array.from(sections, ([section, items]) =>
                <div key={section} role="group" aria-label={section}>
                    <span>{section}</span>
                    {items.map(item =>
                        <a key={item.url} href={item.url} aria-current={item === page ? 'page' : undefined}>
                            <PageIcon page={item} />{item.frontmatter.title}
                        </a>)}
                </div>)}
        </nav>
        <article key={page.url}>
            <div className="ll-section"><PageIcon page={page} size={18} />{page.section}</div>
            {children}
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
