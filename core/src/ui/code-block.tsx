import { lazy, Suspense } from 'react';

import type { CodeBlockProps } from '../lib/code-block/code-block.js';
import { CodeCopy } from '../lib/code-copy.js';

const Block = lazy(async () => {
    const { CodeBlock } = await import('../lib/code-block/code-block.js');
    return { default: CodeBlock };
});

export function CodeBlock({
    copyable,
    ...props
}: { code: string; copyable?: boolean } & Pick<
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
>) {
    const block = (
        <Suspense fallback={<pre className="overflow-auto p-4 text-sm">{props.code}</pre>}>
            <Block {...props} className={undefined} style={undefined} />
        </Suspense>
    );
    if (!copyable) return block;
    return (
        <div className="flex min-w-0 items-start gap-2">
            <div className="min-w-0 flex-1">{block}</div>
            <CodeCopy getText={() => props.code} variant="outline" size="icon-sm" />
        </div>
    );
}
