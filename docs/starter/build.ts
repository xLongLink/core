import { cpSync } from 'node:fs';
import core from '../../core/package.json' with { type: 'json' };
import docs from '../package.json' with { type: 'json' };

const target = `${import.meta.dir}/../../core/dist/starter`;
for (const file of ['index.html', 'main.jsx', 'plugin.ts', 'src']) {
    cpSync(`${import.meta.dir}/${file}`, `${target}/${file}`, { recursive: true });
}
for (const file of ['app/pages.jsx', 'build.ts']) {
    cpSync(`${import.meta.dir}/../${file}`, `${target}/${file}`);
}
const dependencies: Record<string, string> = { [core.name]: core.version };
for (const name of ['@mdx-js/react', 'react', 'react-dom', 'react-router', 'shiki'] as const) {
    dependencies[name] = docs.dependencies[name];
}
const devDependencies: Record<string, string> = {};
for (const name of ['@mdx-js/mdx', '@shikijs/rehype', 'rehype-slug', 'remark-gfm', 'vfile', 'vfile-matter'] as const) {
    devDependencies[name] = docs.devDependencies[name];
}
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
