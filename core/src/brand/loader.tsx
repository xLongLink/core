import { useId, useMemo, type ComponentPropsWithoutRef } from 'react';
import { pencilPaths } from '../drawing.js';
import { assembly, guides, intro, loadSteps, outro, solidAt } from './motion.js';
import { logoPaths } from './logo.js';

function animation(name: string, duration: number, start: number, end: number, from: string, to: string) {
    return `.ll-${name} { animation: ll-${name} ${duration}s cubic-bezier(.333,0,.667,1) infinite; }
        @keyframes ll-${name} {
            0%, ${100 * start / duration}% { ${from} }
            ${100 * end / duration}%, 100% { ${to} }
        }`;
}

function Intro() {
    const id = useId();
    const paths = useMemo(pencilPaths, []);
    const pieces = loadSteps.map(({ x, y, angle, length, passes, path }, i) => {
        const piece = `${id}-piece-${i}`;
        return <g key={piece}>
            <clipPath id={piece}><path d={path} /></clipPath>
            <g clipPath={`url(#${piece})`}>
                <g transform={`translate(${x} ${y}) rotate(${angle * 180 / Math.PI})`}>
                    {passes.map(({ end, lines }, pass) => (
                        <g key={end} transform={pass % 2 ? `translate(${length} 0) scale(-1 1)` : undefined}>
                            <g className={`ll-shade-${i}-${pass}`}>
                                {lines.map(({ seed, height, offset, dy, opacity }) => {
                                    const reach = length + offset;
                                    return <use key={seed} href={`#${id}-p${seed % paths.length}`}
                                        opacity={opacity}
                                        transform={`matrix(${reach / 400} ${dy / 400} 0 ${.48 + reach / 480} 0 ${height})`} />;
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
            ${animation('mark', intro, intro - .14, intro, 'opacity:1', 'opacity:0')}
            ${animation('outline', intro, solidAt, solidAt + .08, 'opacity:.34', 'opacity:0')}
            ${animation('solid', intro, solidAt, solidAt + .08, 'opacity:0', 'opacity:1')}
            ${loadSteps.flatMap(({ start, duration, passes }, i) => passes.map((p, pass) =>
                animation(`shade-${i}-${pass}`, intro, start + duration * p.start, start + duration * p.end,
                    'transform:scaleX(0)', 'transform:scaleX(1)')
            )).join('\n')}
        }`}</style>
        <defs>{paths.map((d, i) => <path key={i} id={`${id}-p${i}`} d={d} />)}</defs>
        <path className="ll-outline" d={logo} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0} />
        <g fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round">{pieces}</g>
        <path className="ll-solid" d={logo} />
    </g>;
}

function Outro() {
    return <>
        <style>{`@media (prefers-reduced-motion: no-preference) {
            .ll-logo-guide {
                animation: ll-logo-guide ${outro}s cubic-bezier(.333,0,.667,1) infinite;
                transform-box: fill-box;
                transform-origin: center;
            }
            @keyframes ll-logo-guide {
                0% { opacity:0; transform:scale(0); animation-timing-function:cubic-bezier(.333,1,.667,1); }
                8.696%, 11.957% { opacity:.44; transform:scale(1); }
                21.087%, 100% { opacity:0; transform:scale(0); }
            }
            ${assembly.map(({ start, duration, dx, dy }, i) => animation(`enter-${i}`, outro, start, start + duration,
                `opacity:0; transform:translate(${dx}px,${dy}px)`, 'opacity:1; transform:none'
            )).join('\n')}
        }`}</style>
        <g fill="none" stroke="currentColor" strokeWidth={.9}>
            {guides.map(([x, y, dx, dy]) =>
                <path key={y} className="ll-logo-guide" d={`M${x-dx} ${y-dy}L${x+dx} ${y+dy}`} opacity={0} vectorEffect="non-scaling-stroke" />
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
