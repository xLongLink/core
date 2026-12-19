import { guides } from './guides';
import tailwind from 'bun-plugin-tailwind';
import { views } from './views.jsx';

/** Read the latest commit date per source without using checkout timestamps. */
function guideDates() {
    if (!Bun.which('git')) return {};
    const git = (...args: string[]) =>
        Bun.spawnSync(['git', ...args], { cwd: import.meta.dir })
            .stdout.toString()
            .trim();
    if (git('rev-parse', '--is-shallow-repository') !== 'false') return {};

    const history = git('log', '--relative', '--format=@%cs', '--name-only', '--no-renames', '--', 'src', 'views.jsx');
    const dates: Record<string, string> = {};
    let date;
    for (const line of history.split('\n')) {
        if (line.startsWith('@')) date = line.slice(1);
        else if (line && date) dates[line] ??= date;
    }
    return dates;
}

/** Display the live example as copyable JSX without MDX-only exports. */
export function transform(source: string, path: string) {
    if (!path.includes('/src/components/')) return source;
    const section = source
        .replaceAll('\r\n', '\n')
        .split(/^## Example\n/m)[1]
        ?.split(/^## /m)[0]
        .trim();
    if (!section || !/^export (function \w+|const Example = )/m.test(section)) {
        throw new Error(`Missing component example in ${path}`);
    }
    const code = section
        .replace(/^export const Example = (\/\*\* .*? \*\/\n)?function /m, '$1export default function ')
        .replace(/^export (const |function )/gm, '$1');
    return source.replace(/^## Example$/m, () => `## Example\n\n\`\`\`jsx\n${code}\n\`\`\``);
}

const options = { dates: guideDates(), transform };
export default guides(options);
export const plugins = [guides({ ...options, split: true }), tailwind];
export const routes = views.map(({ url }) => url.slice(1));
