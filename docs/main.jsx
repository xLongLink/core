import './style.css';
import { Logo } from '@xlonglink/core/brand';
import { docsComponents, useGuidePath } from '@xlonglink/core/docs';
import { Documentation } from '@xlonglink/core/layouts';
import { Router, ScrollToSection } from '@xlonglink/core/router';
import { Button, Dropdown, Icon, ThemeProvider, ThemeToggle } from '@xlonglink/core/ui';
import { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { fallbackLanguage, fileLanguage, languages, localizedPath, pathLanguage } from './languages';
import { pagePath } from './page-path';
import LandingPage from './src/index';

// The site is served below a base path, and every other language below `<base>/<language>`.
const base = new URL(document.baseURI).pathname;
const language = pathLanguage(location.pathname.slice(base.length - 1));

const files = import.meta.glob(['./src/**/*.{md,mdx,jsx}', '!./src/index.jsx']);
const metadata = {
    ...import.meta.glob('./src/**/*.{md,mdx}', { eager: true, query: '?frontmatter', import: 'default' }),
    ...import.meta.glob(['./src/**/*.jsx', '!./src/index.jsx'], { eager: true, import: 'frontmatter' })
};
const translations = new Map(
    Object.keys(files)
        .filter((file) => language !== fallbackLanguage && fileLanguage(file) === language)
        .map((file) => [pagePath(file), file])
);
// Every page has one URL per language. A translation replaces the content and overrides the
// frontmatter of its source. Without one, readers get the page in the fallback language.
const pages = Object.keys(files)
    .filter((path) => fileLanguage(path) === fallbackLanguage)
    .map((path) => {
        const url = pagePath(path);
        const file = translations.get(url) ?? path;
        return {
            ...metadata[path],
            ...metadata[file],
            source: file.replace('./', ''),
            language: fileLanguage(file),
            url,
            Content: lazy(files[file])
        };
    })
    .toSorted(
        (left, right) => (left.order ?? Infinity) - (right.order ?? Infinity) || left.url.localeCompare(right.url)
    );
const { Views: views, ...sections } = Object.groupBy(pages, (page) => page.section);
const navigation = [];
const sidebars = new Map();
for (const [section, items] of Object.entries(sections)) {
    const view = views.find(({ group }) => group === section);
    if (view) {
        sidebars.set(section, [
            { url: view.url, title: `Back to ${view.title}`, icon: 'arrow-left' },
            ...items.map((item) => ({ ...item, section: view.title, sectionIcon: view.icon }))
        ]);
    } else {
        navigation.push(...items);
    }
}
navigation.push(...views);

function LanguageSelect() {
    const path = useGuidePath();
    return (
        <Dropdown
            aria-label="Language"
            align="end"
            trigger={
                <Button type="button" variant="ghost" size="icon" aria-label="Language">
                    <Icon icon="languages" size="sm" aria-hidden />
                </Button>
            }
            items={[
                {
                    type: 'radio',
                    label: 'Language',
                    value: language,
                    // The language is part of the router's base path, so changing it loads the page.
                    onValueChange: (code) => location.assign(`${base}${localizedPath(path, code).slice(1)}`),
                    options: languages.map(({ code, label }) => ({ value: code, label }))
                }
            ]}
        />
    );
}

const layout = {
    home: { href: '/', title: 'LongLink Core' },
    logo: <Logo size={28} aria-hidden />,
    github: 'https://github.com/xLongLink/core',
    actions: (
        <>
            <LanguageSelect />
            <ThemeToggle />
        </>
    )
};

function App() {
    const pathname = useGuidePath().toLowerCase();
    const page = pages.find(({ url }) => url === pathname);
    // The landing page and the not-found page exist only in the fallback language.
    const contentLanguage = page?.language ?? fallbackLanguage;
    useEffect(() => {
        document.documentElement.lang = contentLanguage;
    }, [contentLanguage]);
    if (pathname === '/') {
        return (
            <>
                <ScrollToSection />
                <LandingPage {...layout} />
            </>
        );
    }

    const content = page && <page.Content components={docsComponents} />;
    if (page?.standalone) return <Suspense fallback={<output>Loading…</output>}>{content}</Suspense>;
    return (
        <Documentation
            {...layout}
            navigation={sidebars.get(page?.section) ?? navigation}
            currentPath={page?.url}
            updated={page?.updated}
            edit={page && `${layout.github}/edit/main/docs/${page.source}`}
        >
            <Suspense fallback={<output>Loading guide…</output>}>
                <ScrollToSection />
                <h1>{page?.title ?? 'Page not found'}</h1>
                {page?.source.endsWith('.jsx') ? <div className="docs-view">{content}</div> : content}
            </Suspense>
        </Documentation>
    );
}

createRoot(document.querySelector('#root')).render(
    <BrowserRouter basename={`${base}${language === fallbackLanguage ? '' : language}`}>
        <Router>
            <ThemeProvider>
                <App />
            </ThemeProvider>
        </Router>
    </BrowserRouter>
);
