import { readFile } from 'node:fs/promises';
import { expect, it, vi } from 'vitest';
import { examples } from '../../docs/examples';

vi.mock('node:fs/promises', async (original) => ({ ...(await original()), readFile: vi.fn() }));

it('rebuilds a live module from the displayed example when its page changes', async () => {
    const plugin = examples();
    const file = '/docs/src/components/counter.mdx';
    const watched = [];
    const context = { resolve: async () => ({ id: file }), addWatchFile: (path) => watched.push(path) };
    const id = await plugin.resolveId.call(context, './counter.mdx?example', '/docs/preview.jsx');
    const page = (text) =>
        `## Other code\n\n\`\`\`jsx\nthrow new Error('Not the example');\n\`\`\`\n\n## Example\n\n\`\`\`jsx\nfunction Example() { return <Button>${text}</Button>; }\n\`\`\`\n`;

    vi.mocked(readFile).mockResolvedValue(page('Add one'));
    const first = await plugin.load.call(context, id);
    expect(first.code).toContain('Add one');
    expect(first.code).not.toContain('Not the example');
    expect(first.code).toMatch(/export\s+default\s+Example/);
    expect(watched).toContain(file);

    vi.mocked(readFile).mockResolvedValue(page('Add two'));
    const updated = await plugin.load.call(context, id);
    expect(updated.code).toContain('Add two');
    expect(updated.code).not.toContain('Add one');

    vi.mocked(readFile).mockResolvedValue('## Example\n\nNo runnable JSX.');
    await expect(plugin.load.call(context, id)).rejects.toThrow('Missing component example');
});
