import { expect, it, vi } from 'bun:test';

import { useState } from 'react';

import {
    CodeBlock,
    CodeBlockCopyButton,
    CodeBlockExpandButton,
    CodeBlockHeader,
    CodeBlockTitle
} from '../src/lib/code-block/code-block';
import * as ui from '../src/ui/code-block';
import { actAsync, withMounted } from './render';

it('copies raw log lines including notation comments, blank lines and trailing whitespace', async () => {
    const code = 'started // [!code ++]\n\nfinished  \n';
    await withMounted(<ui.CodeBlock code={code} copyable showLineNumbers wrap />, async (output) => {
        const copy = output.querySelector<HTMLButtonElement>('[aria-label="Copy code"]');
        if (!copy) throw new Error('Expected log copy control');

        await actAsync(() => copy.click());

        await expect(navigator.clipboard.readText()).resolves.toBe(code);
    });
});

it('copies source including final newlines independently of the bounded surface and line numbers', async () => {
    // Presentation controls must not enter the clipboard payload.
    const html = '<script>not executable</script><img src=x onerror="alert(2)">';
    const code = `first\n\n${html}\n`;
    await withMounted(
        <CodeBlock code={code} language="html" showLineNumbers highlightedLines={[3]} maxLines={2}>
            <CodeBlockHeader>
                <CodeBlockTitle>Example</CodeBlockTitle>
                <CodeBlockCopyButton />
            </CodeBlockHeader>
            <CodeBlockExpandButton />
        </CodeBlock>,
        async (output) => {
            const copy = output.querySelector<HTMLButtonElement>('[aria-label="Copy code"]');
            const expand = output.querySelector<HTMLButtonElement>('[data-slot="code-block-expand"] button');

            if (!copy || !expand) throw new Error('Expected code controls');
            expect(expand.getAttribute('aria-expanded')).toBe('false');
            await actAsync(() => copy.click());
            await expect(navigator.clipboard.readText()).resolves.toBe(code);
            expect(expand.getAttribute('aria-expanded')).toBe('false');
            expect(copy.getAttribute('aria-label')).toBe('Copied');
            await actAsync(() => expand.click());
            expect(expand.getAttribute('aria-expanded')).toBe('true');
            await vi.waitFor(() => {
                const highlighted = output.querySelector('[data-highlighted][data-code-line="3"]');
                expect(highlighted?.querySelector('[style*="--cb-c"]') ?? null).not.toBeNull();
                expect(highlighted?.textContent).toBe(html);
            });
            expect(output.querySelector('script, img')).toBeNull();
        }
    );
});

it('copies the full source while a selected diff line is folded', async () => {
    const code = 'if (ready) {\n    run();\n}';
    await withMounted(
        <CodeBlock code={code} language="js" foldable selectable diff={{ added: [2] }}>
            <CodeBlockCopyButton />
        </CodeBlock>,
        async (output) => {
            const line = await vi.waitFor(() => {
                const added = output.querySelector<HTMLElement>('[data-diff="add"]');
                if (!added) throw new Error('Expected an added line');
                return added;
            });
            const fold = output.querySelector<HTMLButtonElement>('[aria-label^="Fold lines"]');
            const copy = output.querySelector<HTMLButtonElement>('[aria-label="Copy code"]');
            if (!fold || !copy) throw new Error('Expected fold and copy controls');

            await actAsync(() => line.click());
            await actAsync(() => fold.click());
            expect(output.textContent).not.toContain('run();');
            await actAsync(() => copy.click());
            await expect(navigator.clipboard.readText()).resolves.toBe(code);
            await actAsync(() => fold.click());
            expect(output.querySelector('[aria-selected="true"]')?.textContent).toContain('run();');
        }
    );
});

it('copies the latest source after streaming finishes', async () => {
    function Stream() {
        const [streaming, setStreaming] = useState(true);
        return (
            <>
                <button onClick={() => setStreaming(false)}>Finish</button>
                <CodeBlock code={streaming ? 'first' : 'first\nsecond'} streaming={streaming}>
                    <CodeBlockCopyButton />
                </CodeBlock>
            </>
        );
    }

    await withMounted(<Stream />, async (output) => {
        const finish = output.querySelector('button');
        const copy = output.querySelector<HTMLButtonElement>('[aria-label="Copy code"]');
        if (!finish || !copy) throw new Error('Expected stream and copy controls');
        await actAsync(() => finish.click());
        await actAsync(() => copy.click());
        await expect(navigator.clipboard.readText()).resolves.toBe('first\nsecond');
    });
});

it('announces a denied clipboard write and permits a successful retry', async () => {
    // Denied browser permission must not claim success or disclose exception details.
    await navigator.clipboard.writeText('existing clipboard');
    await withMounted(
        <CodeBlock code="retry source">
            <CodeBlockCopyButton />
        </CodeBlock>,
        async (output) => {
            const copy = output.querySelector<HTMLButtonElement>('[aria-label="Copy code"]');

            if (!copy) throw new Error('Expected copy control');

            const write = vi
                .spyOn(navigator.clipboard, 'writeText')
                .mockRejectedValueOnce(new Error('private details'));

            try {
                await actAsync(() => copy.click());
                expect(copy.getAttribute('aria-label')).toBe('Failed to copy value to clipboard.');
                expect(output.querySelector('[role="alert"]')?.textContent).toBe('Failed to copy value to clipboard.');
                expect(output.textContent).not.toContain('private details');
                await expect(navigator.clipboard.readText()).resolves.toBe('existing clipboard');
                await actAsync(() => copy.click());
                await expect(navigator.clipboard.readText()).resolves.toBe('retry source');
                expect(copy.getAttribute('aria-label')).toBe('Copied');
                expect(output.querySelector('[role="alert"]')).toBeNull();
                expect(copy.dataset.copyFailed).toBeUndefined();
            } finally {
                write.mockRestore();
            }
        }
    );
});

it('replaces highlighted content with readable plain text without tokenizing a large source', async () => {
    // A transformer observes tokenization without replacing the real highlighting boundary.
    const preprocess = vi.fn((source: string) => source);
    const transformers = [{ preprocess }];
    const large = '<img src=x onerror="alert(1)">'.repeat(2000);

    function Preview() {
        const [code, setCode] = useState('<strong>initial</strong>');

        return (
            <>
                <button type="button" onClick={() => setCode(large)}>
                    Load large source
                </button>
                <CodeBlock code={code} language="html" transformers={transformers} />
            </>
        );
    }

    await withMounted(<Preview />, async (output) => {
        await vi.waitFor(() => expect(output.querySelector('code [style*="--cb-c"]')).not.toBeNull());
        const passes = preprocess.mock.calls.length;
        const change = output.querySelector<HTMLButtonElement>('button');

        if (!change) throw new Error('Expected source control');
        await actAsync(() => change.click());
        expect(output.querySelector('code')?.textContent).toBe(large);
        expect(output.querySelector('code [style*="--cb-c"], img')).toBeNull();
        expect(preprocess).toHaveBeenCalledTimes(passes);
    });
});

it('keeps a short replacement readable when the expand control becomes ineligible', async () => {
    function Preview() {
        const [short, setShort] = useState(false);

        return (
            <>
                <button type="button" onClick={() => setShort(!short)}>
                    Change source
                </button>
                <CodeBlock code={short ? 'short' : 'one\ntwo\nthree'} maxLines={2}>
                    <CodeBlockExpandButton />
                </CodeBlock>
            </>
        );
    }

    await withMounted(<Preview />, async (output) => {
        const change = output.querySelector<HTMLButtonElement>('button');

        if (!change) throw new Error('Expected source control');
        expect(output.querySelector('[data-slot="code-block-expand"]')).not.toBeNull();
        await actAsync(() => change.click());
        expect(output.querySelector('[data-slot="code-block-expand"]')).toBeNull();
        expect(output.querySelector('code')?.textContent).toBe('short');
        expect(output.querySelector('[role="region"]')?.hasAttribute('hidden')).toBe(false);
    });
});
