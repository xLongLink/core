import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { Monitor } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Display', icon: Monitor, order: 5, group: 'Display' };

export const sketch = (
    <>
        <g transform="rotate(-10 95 54)">
            <Hatch d="M43 18h103v70H43z" />
        </g>
        <g transform="rotate(5 110 55)">
            <Stroke fill={paper} d="M57 17h109v78H57z" />
            <Stroke d="M65 25h93v52H65zM66 69l25-25 33 33m-14-14 17-16 31 28M66 86h37" />
            <Hatch d="M66 70l25-26 33 33H66z" />
            <circle cx="137" cy="37" r="7" stroke="var(--primary)" strokeWidth="2" />
            <Stroke color="accent" d="M134 86h17m-5-5 5 5-5 4" />
        </g>
    </>
);
