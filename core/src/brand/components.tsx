import { useId, useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { black, chalk, ink, logoPath, silver } from './constants.js';
import { draw, hatchOpacity, strokeWidth } from '../drawing.js';
import { accent, pencil } from './ink.js';

export { Loader } from './loader.js';
export { Wordmark } from './wordmark.js';

type SvgProps = ComponentPropsWithoutRef<'svg'>;

// # Logo
export function Logo({ size = 32, ...props }: SvgProps & { size?: number | string }) {
    return (
        <svg
            viewBox="0 0 256 256"
            width={size}
            height={size}
            fill="currentColor"
            role="img"
            aria-label="LongLink"
            {...props}
        >
            <path d={logoPath} />
        </svg>
    );
}

// # Drawing
type SketchProps = SvgProps & { overlay?: ReactNode };
type DrawingProps = Omit<ComponentPropsWithoutRef<'g'>, 'children' | 'd'> & { d: string };

export function ChalkFilter({ id }: { id: string }) {
    return (
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".46" numOctaves="3" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
    );
}

export function Sketch({ children, overlay, ...props }: SketchProps) {
    const id = useId();
    return (
        <svg color={pencil} strokeWidth={strokeWidth.outline} {...props}>
            <defs>
                <ChalkFilter id={`${id}-chalk`} />
            </defs>
            <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#${id}-chalk)`}
            >
                {children}
            </g>
            {overlay}
        </svg>
    );
}

export function Hatch({ d, fill = 'currentColor', ...props }: DrawingProps) {
    const { shading, outline } = useMemo(() => draw(d, 'hatch'), [d]);
    return (
        <g fill="none" stroke="currentColor" {...props}>
            <path d={shading} stroke={fill} strokeWidth={strokeWidth.hatch} opacity={hatchOpacity} />
            <path d={outline} />
        </g>
    );
}

const strokeColors = { black, chalk, ink, silver, amber: accent, accent: `var(--primary, ${accent})` };

export function Stroke({
    d,
    color,
    fill,
    ...props
}: Omit<DrawingProps, 'color'> & { color?: keyof typeof strokeColors }) {
    const stroke = color ? strokeColors[color] : 'currentColor';
    const { outline } = useMemo(() => draw(d), [d]);
    return (
        <g stroke={stroke} strokeWidth={color ? strokeWidth.accent : undefined} {...props}>
            {fill && <path d={d} fill={fill} stroke="none" />}
            <path d={outline} fill="none" />
        </g>
    );
}
