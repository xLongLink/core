import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { Grid2X2 } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Layout', icon: Grid2X2, order: 3, group: 'Layouts' };

export const sketch = (
    <g transform="rotate(-4 105 55)">
        <Hatch d="M45 23h131v77H45z" />
        <Stroke fill={paper} d="M39 16h131v77H39z" />
        <Stroke d="M39 32h131M47 24h1m6 0h1m6 0h1M75 32v61M85 42h32v41H85zM126 42h34v17h-34z" />
        <Hatch d="M126 66h34v17h-34z" />
        <Stroke color="accent" d="M48 42h18v41H48zM52 50h10m-10 7h7m-7 7h9" />
    </g>
);
