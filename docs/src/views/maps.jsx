import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { Map } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Maps', icon: Map, order: 8, group: 'Maps' };

export const sketch = (
    <>
        <Stroke d="M34 35l44-13 48 15 45-14 6 60-48 15-52-15-45 13zM78 22l-1 61m49-46 3 61" />
        <Hatch d="M34 35l44-13-1 15-44 24zM99 90l20-23 9 4 1 27zM145 57l28-16 4 42-19 6z" />
        <Stroke d="M33 78l44-26 25 7 25-12m-50 5 14-25m38 49 23-16 21 5" />
        <path stroke="var(--primary)" strokeDasharray="4 5" strokeWidth="2" d="M52 80Q82 49 107 73T150 47" />
        <Stroke color="accent" fill={paper} d="M107 72C102 61 83 43 83 31a24 24 0 0 1 48 0c0 14-19 32-24 41z" />
        <circle cx="107" cy="31" r="9" stroke="var(--primary)" strokeWidth="2" />
    </>
);
