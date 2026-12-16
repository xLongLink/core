import { useId } from 'react';

const drawings = {
    book: <>
        <path d="M15 62V45h31l8 8h50v55H15zM21 60l6-24 50 4-1 16M13 62l87-3 7 48-88 2z" />
        <path className="shade" d="M18 61l9-25-1 24zm60-8h24v6H76zM19 109h88l-5 4H22z" />
        <path className="gold" d="M47 74 35 84l12 9m24-20 12 9-12 10m-7-22-10 27" />
        <path d="M113 83h15M130 24l-2 104m1-103h16m-16 26h16m-16 26h16m-16 25h16m-16 26h16" />
    </>,
    palette: <>
        <g transform="rotate(-30 86 118)">
            <path d="M66 133V18h41v115zM66 55h41M66 91h41" />
            <path className="shade" d="M66 18h41v37H66zM66 91h41v42H66z" />
        </g>
        <g transform="rotate(5 86 118)">
            <path className="paper" d="M66 133V14h41v119z" />
            <path d="M66 52h41M66 87h41" />
            <path className="shade" d="M66 52h41v35H66z" />
        </g>
        <g transform="rotate(43 86 118)">
            <path className="paper" d="M66 133V8h41v125z" />
            <path d="M66 48h41M66 85h41" />
            <path className="gold" d="M74 17h25v23H74zM75 34l17-17m-12 23 19-19m-11 19 11-11M74 25l9-8" />
        </g>
        <path className="paper" d="M67 98l146-7 2 39-146 5z" />
        <path d="M116 96v37m48-39 2 37" /><circle cx="87" cy="117" r="6" />
        <path className="shade" d="M117 97l47-3 2 37-50 2z" />
    </>,
    type: <>
        <path className="shade" d="M43 32 188 19l10 99-147 15z" />
        <path className="paper" d="M38 24 182 14l9 97-145 11z" />
        <path d="M54 90l119-9M56 105l73-6m-79-64 40-3" opacity=".65" />
        <text transform="rotate(-5 110 74)" x="61" y="79" style={{font: '600 60px var(--longlink-handwriting)'}}>Aa</text>
        <path className="gold" d="M59 87q32-7 67-6" />
        <path className="paper" d="M145 108l8-20 65-64 13 12-66 63z" />
        <path d="M153 88l12 11m-7-5 65-65m-16 6 13 12" />
        <path className="gold" d="M145 108l5-9 4 4zM211 31l13 11" />
    </>,
    terminal: <g transform="rotate(-6 130 75)">
        <path className="shade" d="M42 25h184v106H42z" />
        <path className="paper" d="M36 20h184v105H36z" />
        <path d="M36 41h184M47 31h2m8 0h2m8 0h2M55 58l8 7-8 7m17 0h23M56 88h83M56 101h54" />
        <path className="gold" d="M184 49l-27 36 18-2-8 27 30-40-19 2zM229 63l8-11m-8 27 13-6" />
    </g>,
    file: <>
        <path className="shade" d="M52 30l102-9 9 108-103 9z" />
        <path className="paper" d="M61 18h82l24 24v87H61z" />
        <path d="M143 18v24h24M78 81h70M78 94h58M78 107h42M76 46h52m-52 12h52M92 36l-8 32m30-32-8 32" />
        <g transform="rotate(5 177 92)">
            <path className="paper" d="M126 70h103v54H126z" />
            <path className="gold" d="M141 109V85l14 14 14-14v24m26-24v24m-11-11 11 11 11-11" />
        </g>
    </>,
    workflow: <>
        <path className="shade" d="M91 16h82v38H91zM29 99h81v36H29zM161 99h80v36h-80z" />
        <path d="M88 13h82v37H88zM25 95h81v36H25zM157 95h81v36h-81z" />
        <path d="M129 51v18M66 87V69h131v18M59 80l7 8 7-8m117 0 7 8 7-8" />
        <path className="gold" d="M99 32h60m-118 81h48m98 0 7 7 15-17" />
    </>
};

export function Illustration({ name }: { name: keyof typeof drawings }) {
    const id = useId();
    return <svg className="ll-art" viewBox="0 0 264 152" aria-hidden="true">
        <defs>
            <filter id={`${id}-chalk`} x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" result="grain" />
                <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <pattern id={`${id}-lines`} width="5" height="5" patternUnits="userSpaceOnUse">
                <path d="M0 5 5 0" stroke="currentColor" strokeWidth=".9" opacity=".6" />
            </pattern>
        </defs>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
            style={{ '--hatch': `url(#${id}-lines)` } as React.CSSProperties}>
            <g id={`${id}-drawing`} filter={`url(#${id}-chalk)`}>{drawings[name] ?? drawings.book}</g>
            <use href={`#${id}-drawing`} x="-1.5" y="1" opacity=".28" />
        </g>
        {name === 'book' && ['main.tsx', 'content/', 'styles.css', 'index.html', 'package.json'].map((file, i) =>
            <text key={file} x="153" y={29 + i * 26}>{file}</text>)}
        {name === 'palette' && <text x="177" y="72">#ffb020</text>}
    </svg>;
}
