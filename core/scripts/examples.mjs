import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

/** Keep the published Solution View source independent of MDX module exports. */
export function exampleSource(markdown) {
    const section = markdown
        .replaceAll('\r\n', '\n')
        .split(/^## Example\n/m)[1]
        ?.split(/^## /m)[0]
        .trim();
    if (!section || !/^export (function \w+|const Example = )/m.test(section)) {
        throw new Error('Missing component example');
    }
    return section
        .replace(/^export const Example = (\/\*\* .*? \*\/\n)?function /m, '$1export default function ')
        .replace(/^export (const |function )/gm, '$1');
}

if (import.meta.main) {
    const directory = '../docs/src/components';
    const examples = {};
    for (const file of readdirSync(directory).sort()) {
        if (!/\.mdx?$/.test(file)) continue;
        const markdown = readFileSync(`${directory}/${file}`, 'utf8');
        const name = markdown.match(/^title: (\w+)$/m)?.[1];
        if (!name || name in examples) throw new Error(`Missing or duplicate component title in ${file}`);
        examples[name] = exampleSource(markdown);
    }

    writeFileSync('dist/docs/examples.json', JSON.stringify(examples));
}
