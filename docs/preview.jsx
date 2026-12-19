import { lazy, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Box } from '@xlonglink/core/ui/box';

const examples = Object.fromEntries(
    Object.entries(import.meta.glob('./src/components/*.mdx', { query: '?example' })).map(([file, load]) => [
        file,
        lazy(load)
    ])
);

/** Isolate live components from document typography and keep heavy examples route-local. */
export function ComponentPreview({ name }) {
    const Example = examples[`./src/components/${name}.mdx`];
    return (
        <Box
            data-docs-unstyled
            role="region"
            aria-label={`${name} preview`}
            background="outline"
            padding={8}
            minHeight={160}
            overflow="auto"
            center
        >
            <ErrorBoundary fallback={<p role="alert">Unable to render example.</p>}>
                <Suspense fallback={<span role="status">Loading example…</span>}>
                    <Example />
                </Suspense>
            </ErrorBoundary>
        </Box>
    );
}
