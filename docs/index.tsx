import { CodeBlock } from '@xlonglink/docs';
import { Contours, Guide } from './landing';

export default function Home() {
    return <main className="ll-home">
        <Contours />
        <h1>LongLink <span className="core-title">Core</span></h1>
        <p>LongLink brand assets and React components for Markdown and MDX documentation.</p>
        <CodeBlock><code>npm install @xlonglink/docs</code></CodeBlock>
        <nav aria-label="Guides">
            <Guide href="/getting-started" icon="book" title="Getting started">
                Choose a package and install it with npm.
            </Guide>
            <Guide href="/docs" icon="file" title="Docs">
                Build a React guide with Markdown and MDX.
            </Guide>
            <Guide href="/brand" icon="palette" title="Brand">
                Use LongLink colors, fonts, and logos.
            </Guide>
        </nav>
    </main>;
}
