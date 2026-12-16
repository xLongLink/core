import { useId, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import * as colors from './colors.js';

type SketchProps = ComponentPropsWithoutRef<'svg'> & { overlay?: ReactNode };
type PathProps = ComponentPropsWithoutRef<'path'>;

export function Sketch({ children, overlay, ...props }: SketchProps) {
    const id = useId();
    return <svg color={`light-dark(#242322, ${colors.chalk})`} {...props}>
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
            style={{ '--longlink-hatch': `url(#${id}-lines)` } as CSSProperties}>
            <g id={`${id}-drawing`} filter={`url(#${id}-chalk)`}>{children}</g>
            <use href={`#${id}-drawing`} x="-1.5" y="1" opacity=".28" />
        </g>
        {overlay}
    </svg>;
}

export function Hatch(props: PathProps) {
    return <path fill="var(--longlink-hatch)" {...props} />;
}

export function Stroke({ color, ...props }: Omit<PathProps, 'color'> & { color?: keyof typeof colors }) {
    const stroke = color === 'amber' ? `light-dark(#b56c00, ${colors.amber})` : color && colors[color];
    return <path fill="none" stroke={stroke ?? 'currentColor'} strokeWidth={color ? 3 : undefined} {...props} />;
}
