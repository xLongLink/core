import { useId, useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import rough from 'roughjs';
import * as colors from './colors.js';

type SketchProps = ComponentPropsWithoutRef<'svg'> & { overlay?: ReactNode };
type DrawingProps = Omit<ComponentPropsWithoutRef<'g'>, 'children' | 'd'> & { d: string };

// Rough.js declares an ESM default but ships module.exports to Node.
const pen = (rough as unknown as typeof rough.default).generator();

function draw(d: string, hatch = false) {
    const { sets } = pen.path(d, {
        seed: 42, roughness: .65, hachureGap: 4, fill: hatch ? 'currentColor' : undefined
    });
    return sets.map(set => pen.opsToPath(set, 2));
}

export function Sketch({ children, overlay, ...props }: SketchProps) {
    const id = useId();
    return <svg color={`light-dark(#242322, ${colors.chalk})`} {...props}>
        <defs>
            <filter id={`${id}-chalk`} x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" result="grain" />
                <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </defs>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${id}-chalk)`}>
            {children}
        </g>
        {overlay}
    </svg>;
}

export function Hatch({ d, fill = 'currentColor', ...props }: DrawingProps) {
    const [lines, outline] = useMemo(() => draw(d, true), [d]);
    return <g fill="none" stroke="currentColor" {...props}>
        <path d={lines} stroke={fill} strokeWidth=".9" opacity=".6" />
        <path d={outline} />
    </g>;
}

export function Stroke({ d, color, fill, ...props }: Omit<DrawingProps, 'color'> & { color?: keyof typeof colors }) {
    const stroke = color === 'amber' ? `light-dark(#b56c00, ${colors.amber})` : color && colors[color];
    const [outline] = useMemo(() => draw(d), [d]);
    return <g stroke={stroke ?? 'currentColor'} strokeWidth={color ? 3 : undefined} {...props}>
        {fill && <path d={d} fill={fill} stroke="none" />}
        <path d={outline} fill="none" />
    </g>;
}
