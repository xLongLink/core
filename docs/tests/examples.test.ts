import { expect, it } from 'bun:test';
import { transform } from '../scripts/plugin';

const path = '/docs/src/components/button.mdx';

it('shows copyable JSX alongside the live example without page imports, the sketch, or prose', () => {
    const page = `import { Button } from '@xlonglink/core';

export const sketch = <path />;

<Preview><Example /></Preview>

## Example

export const label = 'Save';

export function Example() {
  return <Button>{label}</Button>;
}

## Properties

Button options`;
    const result = transform(page, path);
    expect(result).toContain(`\`\`\`jsx
const label = 'Save';

function Example() {
  return <Button>{label}</Button>;
}
\`\`\``);
    expect(result).toContain('export function Example()');
    expect(() => transform('## Example\n\nNo runnable JSX.', path)).toThrow('Missing component example');
});

it('preserves default exports for standalone Solution Views', () => {
    const source = transform('## Example\n\nexport const Example = function Files() { return <Grid />; }', path);
    expect(source).toContain('export default function Files() { return <Grid />; }');
});
