import { paper } from '@xlonglink/core/ink';
import { Hatch, Stroke } from '@xlonglink/core/react';
import { Webhook } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Hooks', icon: Webhook, order: 2, group: 'Hooks' };

export const sketch = (
    <>
        <Stroke d="M59 57C48 25 84 9 109 21l-9-11m9 11-14 3M151 49c13 32-19 53-49 42l10 10m-10-10 14-4" />
        <Hatch d="M44 66h29v21H44zM138 27h29v21h-29z" />
        <Stroke fill={paper} d="M40 61h29v21H40zM134 22h29v21h-29z" />
        <Stroke d="M48 71h13m81-39h13M69 71h12l9-9m44-30h-9l-8 10" />
        <Stroke
            color="accent"
            d="M94 39c-13 0-6 14-15 16 10 1 3 16 15 16m21-32c14 0 6 14 16 16-10 1-3 16-16 16m-5-32-11 32"
        />
    </>
);
