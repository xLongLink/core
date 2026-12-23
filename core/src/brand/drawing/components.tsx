import { type ComponentPropsWithoutRef, type CSSProperties, type ReactNode, useId, useMemo } from 'react';

import { black, chalk, graphite, ink, silver } from '../constants.js';
import { accent, hatch, pencil } from '../ink.js';
import { draw, hatchOpacity, strokeWidth } from './paths.js';

type SvgProps = ComponentPropsWithoutRef<'svg'>;

type SketchProps = SvgProps & { overlay?: ReactNode; texture?: 'chalk' | 'graphite' };
type DrawingProps = Omit<ComponentPropsWithoutRef<'g'>, 'children' | 'd'> & { d: string };

// # Textures
type ChalkFilterProps = {
    id: string;
    type?: 'fractalNoise' | 'turbulence';
    baseFrequency?: number;
    numOctaves?: number;
    scale?: number;
};

export function ChalkFilter({
    id,
    type = 'fractalNoise',
    baseFrequency = 0.46,
    numOctaves = 3,
    scale = 3
}: ChalkFilterProps) {
    return (
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type={type} baseFrequency={baseFrequency} numOctaves={numOctaves} result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale={scale} xChannelSelector="R" yChannelSelector="G" />
        </filter>
    );
}

export function GraphitePattern({ id }: { id: string }) {
    return (
        <pattern id={id} width="12" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
            <rect width="12" height="64" fill={graphite} />
            <path d="M1 0Q3 26 1 64M6 0L5 41 6 64M10 12V54" stroke={chalk} strokeOpacity=".4" strokeWidth="1.5" />
        </pattern>
    );
}

export function HatchPattern({ id }: { id: string }) {
    return (
        <pattern
            id={id}
            width={hatch.width}
            height={hatch.height}
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${hatch.angle})`}
        >
            <path d={hatch.path} stroke={chalk} strokeWidth="1.35" opacity=".32" />
        </pattern>
    );
}

export function useSketchTexture(texture: 'chalk' | 'graphite' = 'chalk') {
    const id = useId();
    const patterned = texture === 'graphite';
    return {
        style: patterned ? ({ '--sketch-graphite': `url(#${id}-graphite)` } as CSSProperties) : undefined,
        filter: `url(#${id}-chalk)`,
        defs: (
            <defs>
                {patterned && <GraphitePattern id={`${id}-graphite`} />}
                <ChalkFilter
                    id={`${id}-chalk`}
                    {...(patterned && { type: 'turbulence', baseFrequency: 0.12, scale: 3.5 })}
                />
            </defs>
        )
    };
}

// # Sketch
export function Sketch({ children, overlay, texture = 'chalk', ...props }: SketchProps) {
    const { defs, filter, style } = useSketchTexture(texture);
    return (
        <svg color={pencil} strokeWidth={strokeWidth.outline} {...props}>
            {defs}
            <g
                style={style}
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={filter}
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
