import { expect, it } from 'bun:test';
import { exampleSource } from '../scripts/examples.mjs';

it('publishes the live MDX example without page imports, the sketch, or surrounding prose', () => {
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
    expect(exampleSource(page)).toBe(`const label = 'Save';

function Example() {
  return <Button>{label}</Button>;
}`);
    expect(() => exampleSource('## Example\n\nNo runnable JSX.')).toThrow('Missing component example');
});

it('preserves default exports for standalone Solution Views', () => {
    const source = exampleSource('## Example\n\nexport const Example = function Files() { return <Grid />; }');
    expect(source).toBe('export default function Files() { return <Grid />; }');
});
