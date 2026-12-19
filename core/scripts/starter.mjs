import { cpSync, writeFileSync } from 'node:fs';
import core from '../package.json' with { type: 'json' };
import docs from '../../docs/package.json' with { type: 'json' };

const target = 'dist/starter';
cpSync('../docs/starter', target, { recursive: true });
for (const file of ['guides.ts', 'pages.jsx', 'site.ts']) {
    cpSync(`../docs/${file}`, `${target}/${file}`);
}
const dependencies = { [core.name]: core.version };
for (const name of ['@mdx-js/react', 'react', 'react-dom', 'react-router', 'shiki']) {
    dependencies[name] = docs.dependencies[name];
}
const devDependencies = { ...docs.devDependencies };
delete devDependencies.tailwindcss;
delete devDependencies['bun-plugin-tailwind'];
const project = {
    name: 'docs',
    private: true,
    type: 'module',
    packageManager: docs.packageManager,
    scripts: docs.scripts,
    dependencies,
    devDependencies
};
writeFileSync(`${target}/package.json`, JSON.stringify(project, null, 4) + '\n');
