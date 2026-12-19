import { spawnSync } from 'node:child_process';
import tailwindcss from '@tailwindcss/vite';
import { docs } from './guides.ts';
import { exampleSource } from '../core/scripts/examples.mjs';
import { views } from './views.jsx';

/** Read the latest commit date per source without using checkout timestamps. */
function guideDates() {
    const git = (...args) => spawnSync('git', args, { cwd: import.meta.dirname, encoding: 'utf8' }).stdout?.trim();
    if (git('rev-parse', '--is-shallow-repository') !== 'false') return {};

    const history = git('log', '--relative', '--format=@%cs', '--name-only', '--no-renames', '--', 'src', 'views.jsx');
    const dates = {};
    let date;
    for (const line of history?.split('\n') ?? []) {
        if (line.startsWith('@')) date = line.slice(1);
        else if (line) dates[line] ??= date;
    }
    return dates;
}

export default {
    define: { __GUIDE_DATES__: JSON.stringify(guideDates()) },
    build: { cssTarget: 'esnext' },
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [
        tailwindcss(),
        {
            name: 'longlink:example-source',
            transform(source, id) {
                if (!id.endsWith('.mdx') || !id.includes('/src/components/')) return;
                const code = exampleSource(source);
                return source.replace('## Example', () => `## Example\n\n\`\`\`jsx\n${code}\n\`\`\``);
            }
        },
        docs(views)
    ]
};
