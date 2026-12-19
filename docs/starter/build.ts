import { cpSync } from 'node:fs';
import core from '../../core/package.json' with { type: 'json' };
import docs from '../package.json' with { type: 'json' };

const target = `${import.meta.dir}/../../core/dist/starter`;
for (const file of ['index.html', 'main.jsx', 'src']) {
    cpSync(`${import.meta.dir}/${file}`, `${target}/${file}`, { recursive: true });
}
cpSync(`${import.meta.dir}/plugin.ts`, `${target}/scripts/plugin.ts`);
for (const file of ['scripts/guides.ts', 'app/pages.jsx', 'scripts/site.ts']) {
    cpSync(`${import.meta.dir}/../${file}`, `${target}/${file}`);
}
const dependencies: Record<string, string> = { [core.name]: core.version };
for (const name of ['@mdx-js/react', 'react', 'react-dom', 'react-router', 'shiki'] as const) {
    dependencies[name] = docs.dependencies[name];
}
const devDependencies: Record<string, string> = { ...docs.devDependencies };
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
await Bun.write(`${target}/package.json`, JSON.stringify(project, null, 4) + '\n');
