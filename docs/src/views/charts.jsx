import { Hatch, Stroke } from '@xlonglink/core/react';
import { ChartColumn } from 'lucide-react';
export { Cards as default } from '../../app/cards.jsx';

export const frontmatter = { title: 'Charts', icon: ChartColumn, order: 7, group: 'Charts' };

export const sketch = (
    <>
        <Stroke d="M39 18v73h137M53 91V68h17v23m44 0V53h17v38" />
        <Hatch d="M83 90V46h17v44zM144 90V32h17v58z" />
        <Stroke color="accent" d="M51 54l38-25 30 10 42-26m-15 1 15-1-5 13" />
        <Stroke d="M33 34h6m-6 19h6m-6 19h6M61 91v5m30-5v5m31-5v5m30-5v5" />
    </>
);
