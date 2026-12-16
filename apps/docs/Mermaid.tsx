import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    suppressErrorRendering: true,
    look: 'handDrawn',
    handDrawnSeed: 42,
    htmlLabels: false,
    theme: 'neutral',
    fontFamily: 'Caveat Variable, cursive',
    themeVariables: { fontSize: '24px' },
    themeCSS: 'text, tspan { font-weight: 600 !important; }',
    flowchart: { padding: 22, rankSpacing: 72, nodeSpacing: 20, curve: 'bumpX' },
    sequence: { actorMargin: 80, width: 112, mirrorActors: false }
});

export default function Mermaid({ chart }: { chart: string }) {
    const id = useId();
    const [svg, setSvg] = useState('');
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let active = true;
        async function draw() {
            try {
                await document.fonts.load('600 24px "Caveat Variable"');
                const result = await mermaid.render(`diagram-${id}`, chart);
                if (active) setSvg(result.svg);
            } catch {
                if (active) setFailed(true);
            }
        }
        draw();
        return () => { active = false; };
    }, [chart, id]);

    return <figure className="diagram">
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            <defs>
                <filter id={`ink-${id}`}>
                    <feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" result="grain" />
                    <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" xChannelSelector="R" yChannelSelector="G" result="chalk" />
                    <feComposite in="chalk" in2="SourceGraphic" operator="arithmetic" k2=".8" k3=".2" />
                </filter>
            </defs>
        </svg>
        {failed ? <p role="alert">Could not render the diagram.</p> :
            <div className="ll-frame">
                <div className="diagram-canvas" dangerouslySetInnerHTML={{ __html: svg }}
                    style={{ filter: `url(#ink-${id})` }} />
            </div>}
        <details open={failed}>
            <summary>Mermaid source</summary>
            <pre><code>{chart}</code></pre>
        </details>
    </figure>;
}
