// Adapted from xLongLink/vitetheme's Contours.vue for React (Apache-2.0).
import type { ReactNode } from 'react';
import { BookOpen, FileText, Palette, Terminal, Type, Workflow } from 'lucide-react';
import { Illustration } from './illustrations.js';

export const icons = { book: BookOpen, file: FileText, palette: Palette, terminal: Terminal, type: Type, workflow: Workflow };

export function Guide({ icon, href, title, children }: {
    icon: keyof typeof icons; href: string; title: string; children: ReactNode;
}) {
    return <a className="ll-guide" href={href}>
        <Illustration name={icon} />
        <strong>{title}</strong>
        {children}
    </a>;
}

export function Contours() {
    return <svg className="ll-contours" viewBox="0 0 1536 900" preserveAspectRatio="none" aria-hidden fill="none">
        {[5, 11, 17, 23].map(index => {
            const i = (index + 1) * 1.5 + Math.sin(index * 4) * .22;
            return <path key={index} pathLength="100"
                d={`M-20 ${350 + i * 9} C320 ${680 + i * 6} 570 ${660 - i * 10} 875 ${335 + i * 4}
                    S1170 ${60 - i * 5} 1560 ${230 + i * 9}`} />;
        })}
    </svg>;
}
