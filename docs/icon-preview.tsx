import { sidebarIcons } from '@xlonglink/core/docs';

export function IconPreview() {
    return <div className="icon-preview">
        {Object.entries(sidebarIcons).map(([name, Icon]) => (
            <span key={name}>
                <Icon size={32} aria-hidden />
                {name}
            </span>
        ))}
    </div>;
}
