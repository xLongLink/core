import { useId, useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import * as colors from './colors.js';
import { draw, hatchOpacity, strokeWidth } from '../drawing.js';
import { accent, pencil } from './ink.js';
import { logoPaths } from './logo.js';
import { wordmarkPath } from './wordmark.js';

export { Loader } from './loader.js';

type SvgProps = ComponentPropsWithoutRef<'svg'>;

export function Logo({ size = 32, ...props }: SvgProps & { size?: number | string }) {
    return <svg viewBox="0 0 256 256" width={size} height={size} fill="currentColor" role="img" aria-label="LongLink" {...props}>
        <path d={logoPaths.join(' ')} />
    </svg>;
}

export function Wordmark({ width = 180, ...props }: SvgProps) {
    return <svg viewBox="0 0 1939 291" width={width} fill="currentColor" role="img" aria-label="LongLink" {...props}>
        <path transform="scale(.25)" fillRule="evenodd" d={wordmarkPath} />
    </svg>;
}

type SketchProps = ComponentPropsWithoutRef<'svg'> & { overlay?: ReactNode };
type DrawingProps = Omit<ComponentPropsWithoutRef<'g'>, 'children' | 'd'> & { d: string };

export function Sketch({ children, overlay, ...props }: SketchProps) {
    const id = useId();
    return <svg color={pencil} strokeWidth={strokeWidth.outline} {...props}>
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
    const { shading, outline } = useMemo(() => draw(d, 'hatch'), [d]);
    return <g fill="none" stroke="currentColor" {...props}>
        <path d={shading} stroke={fill} strokeWidth={strokeWidth.hatch} opacity={hatchOpacity} />
        <path d={outline} />
    </g>;
}

export function Stroke({ d, color, fill, ...props }: Omit<DrawingProps, 'color'> & { color?: keyof typeof colors }) {
    const stroke = color === 'amber' ? accent : color && colors[color];
    const { outline } = useMemo(() => draw(d), [d]);
    return <g stroke={stroke ?? 'currentColor'} strokeWidth={color ? strokeWidth.accent : undefined} {...props}>
        {fill && <path d={d} fill={fill} stroke="none" />}
        <path d={outline} fill="none" />
    </g>;
}
