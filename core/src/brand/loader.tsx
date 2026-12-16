import { useId, useMemo, type ComponentPropsWithoutRef } from 'react';
import rough from 'roughjs';
import { logoPaths } from './logo.js';

const slope = Math.atan2(-2, 1) * 180 / Math.PI;
const strokes = [
    { x: 31, y: 219, angle: 0, length: 191, turns: [100, 317.3, 428, 510] },
    { x: 207, y: 187, angle: 180, length: 124, turns: [570, 675.6, 790] },
    { x: 161, y: 67, angle: slope + 180, length: 115, turns: [840, 920] },
    { x: 55, y: 204, angle: slope, length: 195, turns: [940, 1060] }
];

function random(seed: number) {
    const value = Math.sin(seed * 13.531 + 36.452) * 48233.53;
    return value - Math.floor(value);
}

function pencilPaths() {
    const pen = (rough as unknown as typeof rough.default).generator();
    return Array.from({ length: 17 }, (_, i) => {
        const line = pen.line(0, 0, 400, 0, {
            roughness: 2.1, bowing: 1.45, seed: 291 + 47 * i, preserveVertices: true
        });
        return pen.opsToPath(line.sets[0], 3);
    });
}

function animation(name: string, duration: number, start: number, end: number, from: string, to: string) {
    return `.ll-${name} { animation: ll-${name} ${duration}ms cubic-bezier(.333,0,.667,1) infinite; }
        @keyframes ll-${name} {
            0%, ${100 * start / duration}% { ${from} }
            ${100 * end / duration}%, 100% { ${to} }
        }`;
}

function Intro() {
    const id = useId();
    const paths = useMemo(pencilPaths, []);
    const passes = strokes.map(({ x, y, angle, length, turns }, i) => {
        const width = 24 / (turns.length - 1);
        const piece = `${id}-piece-${i}`;
        return <g key={piece}>
            <clipPath id={piece}><path d={logoPaths[3 - i]} /></clipPath>
            <g clipPath={`url(#${piece})`}>
                <g transform={`translate(${x} ${y}) rotate(${angle})`}>
                    {turns.slice(1).map((end, pass) => (
                        <g key={end} transform={pass % 2 ? `translate(${length} 0) scale(-1 1)` : undefined}>
                            <g className={`ll-shade-${i}-${pass}`}>
                                {Array.from({ length: width + 4 }, (_, j) => {
                                    const seed = x + 43 * pass + j;
                                    const h = -14 + pass * width + j + random(seed);
                                    const reach = length + (random(seed + 27) - .5) * 16 + h * .55;
                                    const dy = random(seed + 61) * 3 - 1.5;
                                    return <use key={seed} href={`#${id}-p${seed % paths.length}`}
                                        opacity={.42 + random(seed + 5) * .4}
                                        transform={`matrix(${reach / 400} ${dy / 400} 0 ${.48 + reach / 480} 0 ${h})`} />;
                                })}
                            </g>
                        </g>
                    ))}
                </g>
            </g>
        </g>;
    });
    const logo = logoPaths.join(' ');
    return <g className="ll-mark" transform="translate(1.5 -1)">
        <style>{`@media (prefers-reduced-motion: no-preference) {
            ${animation('mark', 1300, 1160, 1300, 'opacity:1', 'opacity:0')}
            ${animation('outline', 1300, 1060, 1140, 'opacity:.34', 'opacity:0')}
            ${animation('solid', 1300, 1060, 1140, 'opacity:0', 'opacity:1')}
            ${strokes.flatMap(({ turns }, i) => turns.slice(1).map((end, pass) =>
                animation(`shade-${i}-${pass}`, 1300, turns[pass], end, 'transform:scaleX(0)', 'transform:scaleX(1)')
            )).join('\n')}
        }`}</style>
        <defs>{paths.map((d, i) => <path key={i} id={`${id}-p${i}`} d={d} />)}</defs>
        <path className="ll-outline" d={logo} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0} />
        <g fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round">{passes}</g>
        <path className="ll-solid" d={logo} />
    </g>;
}

function Outro() {
    return <>
        <style>{`@media (prefers-reduced-motion: no-preference) {
            .ll-guides {
                animation: ll-guides 4600ms cubic-bezier(.333,0,.667,1) infinite;
                transform-box: fill-box;
                transform-origin: center;
            }
            @keyframes ll-guides {
                0% { opacity:0; transform:scale(0); animation-timing-function:cubic-bezier(.333,1,.667,1); }
                8.696%, 11.957% { opacity:.44; transform:scale(1); }
                21.087%, 100% { opacity:0; transform:scale(0); }
            }
            ${logoPaths.map((_, i) => animation(`enter-${i}`, 4600, 460 - i * 100, 940 - i * 100,
                `opacity:0; transform:translate(${i < 2 ? '-32px,64px' : '96px,0'})`, 'opacity:1; transform:none'
            )).join('\n')}
        }`}</style>
        <g fill="none" stroke="currentColor" strokeWidth={.9}>
            {['M11 268L165 -40', 'M92 -46L246 262', 'M-182 198H438', 'M-182 228H438'].map(d =>
                <path key={d} className="ll-guides" d={d} opacity={0} vectorEffect="non-scaling-stroke" />
            )}
        </g>
        {logoPaths.map((d, i) => <path key={d} className={`ll-enter-${i}`} d={d} />)}
    </>;
}

type LoaderProps = ComponentPropsWithoutRef<'svg'> & { size?: number | string; variant?: 'intro' | 'outro' };

export function Loader({ variant = 'intro', size = 64, ...props }: LoaderProps) {
    return <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" role="img"
        aria-label="LongLink loading" {...props}>
        <style>{'@media (prefers-color-scheme: dark) { svg:root { color: #f6f6f6 } }'}</style>
        {variant === 'intro' ? <Intro /> : <Outro />}
    </svg>;
}
