import { type ComponentProps, Fragment, useEffect, useRef, useState } from 'react';

import { cn } from '../utils.js';
import { CodeCopy } from './code-copy.js';

type Line = { tokens: { content: string; color?: string; colorDark?: string }[] };
type SourceProps = {
    code: string;
    language?: string;
    highlight?: (code: string, options: { language?: string }) => Promise<Line[]>;
};

function Source({ code, language, highlight }: SourceProps) {
    const [lines, setLines] = useState<Line[]>();
    useEffect(() => {
        if (!highlight) return;
        let active = true;
        void highlight(code, { language }).then(
            (result) => {
                if (active) setLines(result);
            },
            () => {
                if (active) setLines(undefined);
            }
        );
        return () => {
            active = false;
        };
    }, [code, language, highlight]);
    return (
        <code>
            {((highlight && lines) || code.split('\n')).map((line, index) => (
                <Fragment key={index}>
                    {index > 0 && '\n'}
                    <span className="line">
                        {typeof line === 'string'
                            ? line
                            : line.tokens.map(({ content, color, colorDark }, i) => (
                                  <span
                                      key={i}
                                      style={
                                          color && colorDark
                                              ? { color: `light-dark(${color}, ${colorDark})` }
                                              : undefined
                                      }
                                  >
                                      {content}
                                  </span>
                              ))}
                    </span>
                </Fragment>
            ))}
        </code>
    );
}

type CodeBlockProps = ComponentProps<'pre'> &
    Partial<SourceProps> & { frameClassName?: string; lineNumbers?: boolean; wrap?: boolean; framed?: boolean };

export function CodeBlock({
    code,
    language,
    highlight,
    frameClassName,
    lineNumbers,
    wrap,
    framed = true,
    children,
    ...props
}: CodeBlockProps) {
    const block = useRef<HTMLPreElement>(null);
    return (
        <div
            className={cn('code-block', framed && 'sketch-frame', frameClassName)}
            data-line-numbers={lineNumbers || undefined}
            data-wrap={wrap || undefined}
        >
            {language && <span>{language}</span>}
            <CodeCopy getText={() => code ?? block.current?.textContent ?? ''} />
            <pre {...props} ref={block}>
                {code === undefined ? (
                    children
                ) : (
                    <Source key={`${language}:${code}`} code={code} language={language} highlight={highlight} />
                )}
            </pre>
        </div>
    );
}
