import type { ComponentProps, ComponentType } from 'react';

export function IconPreview({ icons }: { icons: Record<string, ComponentType<ComponentProps<'svg'> & { size?: number }>> }) {
    return <div className="icon-preview">
        {Object.entries(icons).map(([name, Icon]) => (
            <span key={name}>
                <Icon size={32} aria-hidden />
                {name}
            </span>
        ))}
    </div>;
}
