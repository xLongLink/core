import { CodeBlock } from '@xlonglink/core/docs';
import { Contours, Guide } from './landing';

export default function Home() {
    return <main className="ll-home">
        <Contours />
        <h1>LongLink <span className="core-title">Core</span></h1>
        <p>LongLink drawing tools, brand assets and React components for Markdown and MDX documentation.</p>
        <CodeBlock><code>npm install @xlonglink/core</code></CodeBlock>
        <nav aria-label="Guides">
            <Guide href="/getting-started" icon="book" title="Getting started">
                Install Core with npm.
            </Guide>
            <Guide href="/docs" icon="file" title="Docs">
                Build a React guide with Markdown and MDX.
            </Guide>
            <Guide href="/brand" icon="palette" title="Brand">
                Use LongLink colors, fonts and logos.
            </Guide>
        </nav>
    </main>;
}
