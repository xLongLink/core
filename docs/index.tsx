import { CodeBlock, GuideCards } from '@xlonglink/core/docs';
import { Contours } from './landing';
import { drawings } from './illustrations';

export default function Home() {
    return <main className="ll-home">
        <Contours />
        <h1>LongLink <span className="core-title">Core</span></h1>
        <p>LongLink drawing tools, brand assets and React components for Markdown and MDX documentation.</p>
        <CodeBlock><code>npm install @xlonglink/core</code></CodeBlock>
        <GuideCards guides={[
            { href: '/getting-started', illustration: drawings.book, title: 'Getting started', description: 'Install Core with npm.' },
            { href: '/docs', illustration: drawings.file, title: 'Docs', description: 'Build a React guide with Markdown and MDX.' },
            { href: '/brand', illustration: drawings.palette, title: 'Brand', description: 'Use LongLink colors, fonts and logos.' }
        ]} />
    </main>;
}
