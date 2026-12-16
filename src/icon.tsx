import { forwardRef } from 'react';
import { createLucideIcon, type IconNode, type LucideProps } from 'lucide-react';

export function icon(name: string, nodes: IconNode, strokeWidth: number) {
    const Icon = createLucideIcon(name, nodes);
    const SketchIcon = forwardRef<SVGSVGElement, LucideProps>((props, ref) => (
        <Icon strokeWidth={strokeWidth} {...props} ref={ref} />
    ));
    SketchIcon.displayName = name;
    return SketchIcon;
}
