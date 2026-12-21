import { type ComponentPropsWithoutRef, useId } from 'react';

import { ink, logoPath, logoPaths } from './constants.js';
import { pencilPaths } from './drawing/paths.js';

// # Timing (seconds)
const intro = 1.3;
const outro = 4.6;
const lock = 0.94;
const guide = { appear: 0.4, holdUntil: 0.55, disappear: 0.97 };
const ease = 'cubic-bezier(.333,0,.667,1)';

// # Intro geometry
function random(seed: number) {
    const value = Math.sin(seed * 13.531 + 36.452) * 48_233.53;
    return value - Math.floor(value);
}

function createIntro() {
    const slope = Math.atan2(-2, 1);
    const loadSteps = [
        { x: 31, y: 219, angle: 0, length: 191, start: 0.1, duration: 0.41, turns: [0, 0.53, 0.8, 1] },
        { x: 207, y: 187, angle: Math.PI, length: 124, start: 0.57, duration: 0.22, turns: [0, 0.48, 1] },
        { x: 161, y: 67, angle: slope + Math.PI, length: 115, start: 0.84, duration: 0.08, turns: [0, 1] },
        { x: 55, y: 204, angle: slope, length: 195, start: 0.94, duration: 0.12, turns: [0, 1] }
    ].map(({ x, y, angle, length, start, duration, turns }, i) => {
        const width = 24 / (turns.length - 1);
        const passes = turns.slice(1).map((end, pass) => ({
            start: turns[pass],
            end,
            lines: Array.from({ length: width + 4 }, (_, j) => {
                const seed = x + 43 * pass + j;
                const height = -14 + pass * width + j + random(seed);
                return {
                    seed,
                    height,
                    offset: (random(seed + 27) - 0.5) * 16 + height * 0.55,
                    dy: random(seed + 61) * 3 - 1.5,
                    opacity: 0.42 + random(seed + 5) * 0.4
                };
            })
        }));
        return { x, y, angle, length, start, duration, passes, path: logoPaths[logoPaths.length - 1 - i] };
    });

    const last = loadSteps[loadSteps.length - 1];
    const solidAt = last.start + last.duration;

    const introStyles = loaderStyles(`
    ${animation('mark', intro, intro - 0.14, intro, 'opacity:1', 'opacity:0')}
    ${animation('outline', intro, solidAt, solidAt + 0.08, 'opacity:.34', 'opacity:0')}
    ${animation('solid', intro, solidAt, solidAt + 0.08, 'opacity:0', 'opacity:1')}
    ${loadSteps
        .flatMap(({ start, duration, passes }, i) =>
            passes.map((p, pass) =>
                animation(
                    `shade-${i}-${pass}`,
                    intro,
                    start + duration * p.start,
                    start + duration * p.end,
                    'transform:scaleX(0)',
                    'transform:scaleX(1)'
                )
            )
        )
        .join('\n')}
`);

    return { loadSteps, introStyles, paths: pencilPaths() };
}

function percent(time: number, duration: number) {
    return `${(100 * time) / duration}%`;
}

function animation(name: string, duration: number, start: number, end: number, from: string, to: string) {
    return `.ll-${name} { animation: ll-${name} ${duration}s ${ease} infinite; }
        @keyframes ll-${name} {
            0%, ${percent(start, duration)} { ${from} }
            ${percent(end, duration)}, 100% { ${to} }
        }`;
}

function loaderStyles(rules: string) {
    return `@media (prefers-color-scheme: dark) { svg:root { color: ${ink} } }
        @media (prefers-reduced-motion: no-preference) { ${rules} }`;
}

const guides = [
    [88, 114, 77, -154],
    [169, 108, 77, 154],
    [128, 198, 310, 0],
    [128, 228, 310, 0]
] as const;

function createOutroStyles() {
    return loaderStyles(`
    .ll-logo-guide {
        animation: ll-logo-guide ${outro}s ${ease} infinite;
        transform-box: fill-box;
        transform-origin: center;
    }
    @keyframes ll-logo-guide {
        0% { opacity:0; transform:scale(0); animation-timing-function:cubic-bezier(.333,1,.667,1); }
        ${percent(guide.appear, outro)}, ${percent(guide.holdUntil, outro)} { opacity:.44; transform:scale(1); }
        ${percent(guide.disappear, outro)}, 100% { opacity:0; transform:scale(0); }
    }
    ${logoPaths
        .map((_, i) =>
            animation(
                `enter-${i}`,
                outro,
                lock - 0.48 - i * 0.1,
                lock - i * 0.1,
                `opacity:0; transform:translate(${i < 2 ? -32 : 96}px,${i < 2 ? 64 : 0}px)`,
                'opacity:1; transform:none'
            )
        )
        .join('\n')}
`);
}

let introGeometry: ReturnType<typeof createIntro> | undefined;
let outroStyles: string | undefined;

function Intro() {
    const id = useId();
    introGeometry ??= createIntro();
    const { paths, loadSteps, introStyles } = introGeometry;
    const pieces = loadSteps.map(({ x, y, angle, length, passes, path }, i) => {
        const piece = `${id}-piece-${i}`;
        return (
            <g key={piece}>
                <clipPath id={piece}>
                    <path d={path} />
                </clipPath>
                <g clipPath={`url(#${piece})`}>
                    <g transform={`translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})`}>
                        {passes.map(({ end, lines }, pass) => (
                            <g key={end} transform={pass % 2 ? `translate(${length} 0) scale(-1 1)` : undefined}>
                                <g className={`ll-shade-${i}-${pass}`}>
                                    {lines.map(({ seed, height, offset, dy, opacity }) => {
                                        const reach = length + offset;
                                        return (
                                            <use
                                                key={seed}
                                                href={`#${id}-p${seed % paths.length}`}
                                                opacity={opacity}
                                                transform={`matrix(${reach / 400} ${dy / 400} 0 ${0.48 + reach / 480} 0 ${height})`}
                                            />
                                        );
                                    })}
                                </g>
                            </g>
                        ))}
                    </g>
                </g>
            </g>
        );
    });
    return (
        <g className="ll-mark" transform="translate(1.5 -1)">
            <style>{introStyles}</style>
            <defs>
                {paths.map((d, i) => (
                    <path key={d} id={`${id}-p${i}`} d={d} />
                ))}
            </defs>
            <path className="ll-outline" d={logoPath} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0} />
            <g fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round">
                {pieces}
            </g>
            <path className="ll-solid" d={logoPath} />
        </g>
    );
}

// # Outro
function Outro() {
    return (
        <>
            <style>{(outroStyles ??= createOutroStyles())}</style>
            <g fill="none" stroke="currentColor" strokeWidth={0.9}>
                {guides.map(([x, y, dx, dy]) => (
                    <path
                        key={y}
                        className="ll-logo-guide"
                        d={`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`}
                        opacity={0}
                        vectorEffect="non-scaling-stroke"
                    />
                ))}
            </g>
            {logoPaths.map((path, i) => (
                <path key={path} className={`ll-enter-${i}`} d={path} />
            ))}
        </>
    );
}

// # Loader
type LoaderProps = ComponentPropsWithoutRef<'svg'> & { size?: number | string; variant?: 'intro' | 'outro' };

export function Loader({ variant = 'intro', size = 64, ...props }: LoaderProps) {
    return (
        <svg
            viewBox="0 0 256 256"
            width={size}
            height={size}
            fill="currentColor"
            role="img"
            aria-label="LongLink loading"
            {...props}
        >
            {variant === 'intro' ? <Intro /> : <Outro />}
        </svg>
    );
}
