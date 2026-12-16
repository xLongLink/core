// Adapted from xLongLink/vitetheme's Contours.vue for React (Apache-2.0).
import type { ComponentProps, ReactNode } from 'react';
import { Illustration } from './illustrations';

export function Guide({ icon, href, title, children }: {
    icon: ComponentProps<typeof Illustration>['name']; href: string; title: string; children: ReactNode;
}) {
    return <a className="ll-guide" href={href}>
        <Illustration name={icon} />
        <strong>{title}</strong>
        {children}
    </a>;
}

export function Contours() {
    return <svg className="ll-contours" viewBox="0 0 1536 900" preserveAspectRatio="none" aria-hidden fill="none">
        {Array.from({ length: 24 }, (_, index) => {
            const i = (index + 1) * 1.5 + Math.sin(index * 4) * .22;
            const d = `M-20 ${350 + i * 9} C320 ${680 + i * 6} 570 ${660 - i * 10} 875 ${335 + i * 4}
                S1170 ${60 - i * 5} 1560 ${230 + i * 9}`;
            return <g key={index}>
                <path d={d} opacity=".22" />
                {index % 6 === 5 && <path className="ll-trace" d={d} pathLength="100" />}
            </g>;
        })}
    </svg>;
}
