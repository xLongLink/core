import { Check, Clipboard, X } from 'lucide-react';
import { type ComponentProps, useEffect, useState } from 'react';

import { Button } from './native-button.js';

export type CodeCopyProps = Omit<ComponentProps<typeof Button>, 'value' | 'onCopy'> & {
    timeout?: number;
    onCopy?: (value: string) => void;
    onCopyError?: (error: unknown) => void;
    labels?: { copy?: string; copied?: string };
};

export function CodeCopy({
    getText,
    timeout = 2000,
    onCopy,
    onCopyError,
    labels,
    children,
    ...props
}: CodeCopyProps & { getText: () => string }) {
    const [result, setResult] = useState<{ copied: boolean }>();
    const copied = result?.copied;
    const failed = copied === false;
    const label = failed
        ? 'Failed to copy value to clipboard.'
        : copied
          ? (labels?.copied ?? 'Copied')
          : (labels?.copy ?? 'Copy code');
    const Icon = failed ? X : copied ? Check : Clipboard;

    useEffect(() => {
        if (!result || (result.copied && timeout === 0)) return;
        const timer = window.setTimeout(() => setResult(undefined), result.copied ? timeout : 2000);
        return () => window.clearTimeout(timer);
    }, [result, timeout]);

    async function copy() {
        const text = getText();
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
        } catch (error) {
            setResult({ copied: false });
            onCopyError?.(error);
            return;
        }
        setResult({ copied: true });
        onCopy?.(text);
    }

    return (
        <Button
            type="button"
            variant="ghost"
            size="icon-md"
            data-slot="code-block-copy"
            data-copied={copied || undefined}
            data-copy-failed={failed || undefined}
            aria-label={label}
            title={label}
            onClick={() => void copy()}
            {...props}
        >
            {children ?? <Icon aria-hidden size={16} />}
            <span className="sr-only" role={failed ? 'alert' : 'status'}>
                {result && label}
            </span>
        </Button>
    );
}
