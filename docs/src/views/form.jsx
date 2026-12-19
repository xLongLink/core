import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { ListChecks } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Form', icon: ListChecks, order: 6, group: 'Forms' };

export const sketch = (
    <g transform="rotate(-5 105 55)">
        <Hatch d="M60 21h82v82H60z" />
        <Stroke fill={paper} d="M55 16h81v82H55z" />
        <Stroke fill={paper} d="M79 12h10c0-10 13-10 13 0h9v12H79z" />
        <Stroke d="M67 35h12v12H67zM67 55h12v12H67zM67 75h12v12H67zM89 41h34M89 61h26M89 81h14" />
        <Stroke color="accent" d="M68 39l6 5 10-13M68 59l6 5 10-13" />
        <Stroke fill={paper} d="M114 89l4-15 45-41 11 11-46 41zM118 74l10 11m28-45 10 11" />
        <Stroke color="accent" d="M124 79l37-34" />
    </g>
);
