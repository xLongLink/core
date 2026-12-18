import { lazy, Suspense } from 'react';
import type { CodeBlockProps } from '../lib/code-block/code-block.js';

const Block = lazy(async () => ({ default: (await import('../lib/code-block/code-block.js')).CodeBlock }));

export function CodeBlock(
    props: { code: string } & Pick<
        CodeBlockProps,
        | 'language'
        | 'label'
        | 'showLineNumbers'
        | 'startLine'
        | 'wrap'
        | 'maxLines'
        | 'streaming'
        | 'highlightedLines'
        | 'diff'
        | 'foldable'
    >
) {
    return (
        <Suspense fallback={<pre className="overflow-auto p-4 text-sm">{props.code}</pre>}>
            <Block {...props} className={undefined} style={undefined} />
        </Suspense>
    );
}
