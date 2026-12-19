import { spawnSync } from 'node:child_process';
import tailwindcss from '@tailwindcss/vite';
import { docs } from './guides.ts';
import { examples } from './examples.ts';
import { views } from './views.ts';

/** Read the latest commit date per source without using checkout timestamps. */
function guideDates() {
    const git = (...args) => spawnSync('git', args, { cwd: import.meta.dirname, encoding: 'utf8' }).stdout?.trim();
    if (git('rev-parse', '--is-shallow-repository') !== 'false') return {};

    const history = git('log', '--relative', '--format=@%cs', '--name-only', '--no-renames', '--', 'src', 'views.ts');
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
    plugins: [tailwindcss(), examples(), docs(views)]
};
