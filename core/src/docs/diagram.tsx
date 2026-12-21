import { type CSSProperties, type ReactNode, useEffect, useId, useRef, useState } from 'react';

import { ChalkFilter } from '../brand/drawing/components.js';

async function loadMermaid() {
    const [{ default: mermaid }] = await Promise.all([
        import('mermaid'),
        document.fonts.load('600 24px "Caveat Variable"')
    ]);
    mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        look: 'handDrawn',
        handDrawnSeed: 42,
        htmlLabels: false,
        flowchart: { padding: 22, rankSpacing: 72, nodeSpacing: 20, curve: 'basis' },
        theme: 'base',
        fontFamily: '"Caveat Variable", cursive',
        themeVariables: { fontSize: '24px' }
    });
    return mermaid;
}

let renderer: ReturnType<typeof loadMermaid> | undefined;

function alignArrows(root: HTMLDivElement | null) {
    if (!root) return;
    for (const edge of root.querySelectorAll<SVGPathElement>('.flowchart-link[data-look="handDrawn"][marker-end]')) {
        const length = edge.getTotalLength();
        if (!length) continue;
        // Skip retraced strokes when estimating the direction of the pen.
        const end = edge.getPointAtLength(length);
        for (let offset = 4; offset <= length; offset += 4) {
            const start = edge.getPointAtLength(length - offset);
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 3) continue;
            edge.setAttribute('d', `${edge.getAttribute('d')} l${dx / distance} ${dy / distance}`);
            break;
        }
    }
}

export function Diagram({ children }: { children: ReactNode }) {
    const id = useId().replaceAll(/\W/g, '');
    const source = useRef<HTMLPreElement>(null);
    const [svg, setSvg] = useState('');

    useEffect(() => {
        const text = source.current?.textContent;
        if (!text) return;
        let active = true;
        async function render(code: string) {
            const mermaid = await (renderer ??= loadMermaid().catch((error: unknown) => {
                renderer = undefined;
                throw error;
            }));
            if (!active) return;
            const result = await mermaid.render(`diagram-${id}`, code);
            if (active) setSvg(result.svg);
        }
        render(text).catch(() => {
            if (active) setSvg('');
        });
        return () => {
            active = false;
        };
    }, [id, children]);

    return (
        <>
            <pre ref={source} hidden={Boolean(svg)}>
                {children}
            </pre>
            {svg && (
                <div
                    className="diagram sketch-frame my-7 rounded-xl bg-muted px-[4%] py-5"
                    style={{ '--chalk-filter': `url(#chalk-${id})` } as CSSProperties}
                >
                    <svg className="absolute" width="0" height="0" aria-hidden="true">
                        <defs>
                            <ChalkFilter id={`chalk-${id}`} />
                        </defs>
                    </svg>
                    {/* eslint-disable-next-line react/no-danger -- Mermaid renders SVG in strict mode with HTML labels disabled. */}
                    <div ref={alignArrows} dangerouslySetInnerHTML={{ __html: svg }} />
                </div>
            )}
        </>
    );
}
