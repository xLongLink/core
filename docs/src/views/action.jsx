import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { MousePointerClick } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Action', icon: MousePointerClick, order: 4, group: 'Actions' };

export const sketch = (
    <>
        <Hatch d="M50 39h109v39H50z" />
        <Stroke fill={paper} d="M44 32h108v39H44z" />
        <Stroke d="M62 52h34m-10-10 11 10-11 10M33 47l-11-2m16-18-12-11m29 6-2-12" />
        <Stroke color="accent" fill={paper} d="M115 51l13 44 8-15 17 18 9-9-18-17 16-6z" />
        <Stroke color="accent" d="M111 40l-4-12m14 13 7-12m-22 26-6 3m5-12-9-5" />
    </>
);
