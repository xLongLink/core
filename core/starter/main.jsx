import '@xlonglink/core/styles.css';
import { docsComponents, useGuidePath } from '@xlonglink/core/docs';
import { Documentation } from '@xlonglink/core/layouts';
import { Router, ScrollToSection } from '@xlonglink/core/router';
import { ThemeProvider, ThemeToggle } from '@xlonglink/core/ui';
import { createRoot } from 'react-dom/client';

import pages from './build' with { type: 'macro' };

const files = import.meta.glob('./src/**/*.{md,mdx,jsx}', { eager: true });
const navigation = pages()
    .filter(({ source }) => files[`./${source}`].default)
    .map(({ url, source }) => {
        const { default: Content, frontmatter } = files[`./${source}`];
        const folder = source.match(/^src\/(?<folder>[^/]+)\//u)?.groups.folder ?? 'Guide';
        const title = url.split('/').pop().replaceAll('-', ' ') || 'Home';
        return {
            url,
            title: title.charAt(0).toUpperCase() + title.slice(1),
            section: folder.charAt(0).toUpperCase() + folder.slice(1),
            ...frontmatter,
            element: (
                <>
                    {frontmatter?.title && <h1>{frontmatter.title}</h1>}
                    {source.endsWith('.jsx') ? (
                        <div className="docs-view">
                            <Content />
                        </div>
                    ) : (
                        <Content components={docsComponents} />
                    )}
                </>
            )
        };
    })
    .toSorted(
        (left, right) => (left.order ?? Infinity) - (right.order ?? Infinity) || left.url.localeCompare(right.url)
    );

function App() {
    const path = useGuidePath();
    const page = navigation.find(({ url }) => url === path);

    return (
        <Documentation navigation={navigation} actions={<ThemeToggle />}>
            <ScrollToSection />
            {page?.element ?? <h1>Page not found</h1>}
        </Documentation>
    );
}

createRoot(document.querySelector('#root')).render(
    <Router>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </Router>
);
