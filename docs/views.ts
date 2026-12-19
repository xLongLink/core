import {
    ChartColumn,
    Grid2X2,
    ListChecks,
    Map,
    Monitor,
    MousePointerClick,
    PanelsTopLeft,
    Webhook
} from 'lucide-react';

export const views = [
    { title: 'Introduction', icon: PanelsTopLeft },
    { title: 'Hooks', icon: Webhook },
    { title: 'Layout', icon: Grid2X2, group: 'Layouts' },
    { title: 'Action', icon: MousePointerClick, group: 'Actions' },
    { title: 'Display', icon: Monitor },
    { title: 'Form', icon: ListChecks, group: 'Forms' },
    { title: 'Charts', icon: ChartColumn },
    { title: 'Maps', icon: Map }
].map((view) => ({ ...view, section: 'Views', url: `/views/${view.title.toLowerCase()}` }));
