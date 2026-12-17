import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const directory = '../docs/src/components';
const examples = {};

for (const file of readdirSync(directory).sort()) {
    if (!file.endsWith('.md')) continue;
    const markdown = readFileSync(`${directory}/${file}`, 'utf8').replaceAll('\r\n', '\n');
    const name = markdown.match(/^title: (\w+)$/m)?.[1];
    const code = markdown.match(/^## Example\n+```jsx\n([\s\S]+?)\n```$/m)?.[1];
    if (!name || !code || name in examples) throw new Error(`Missing or duplicate component example in ${file}`);
    examples[name] = code;
}

writeFileSync('dist/docs/examples.json', JSON.stringify(examples));
