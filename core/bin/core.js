#!/usr/bin/env bun
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [command, directory = 'docs', ...extra] = Bun.argv.slice(2);
const usage = 'Usage: bunx @xlonglink/core init [directory]';
if (command === '--help' || directory === '--help') {
    console.log(usage);
    process.exit(0);
}
if (command !== 'init' || !directory || directory.startsWith('-') || extra.length > 0) {
    console.error(usage);
    process.exit(1);
}

const target = path.resolve(directory);
const root = path.resolve(import.meta.dir, '..');
const starter = path.resolve(root, 'starter');
if (!(await Bun.file(path.resolve(root, 'dist/docs/index.js')).exists())) {
    console.error('Build Core before running the local CLI.');
    process.exit(1);
}

mkdirSync(target, { recursive: true });
if (readdirSync(target).length > 0) {
    console.error(`Directory is not empty: ${target}`);
    process.exit(1);
}

for (const file of ['index.html', 'main.jsx', 'build.ts', 'plugin.ts', 'bunfig.toml', 'tsconfig.json', 'src']) {
    cpSync(path.resolve(starter, file), path.resolve(target, file), {
        recursive: true,
        force: false,
        errorOnExist: true
    });
}
writeFileSync(path.resolve(target, '.gitignore'), 'node_modules/\ndist/\n', { flag: 'wx' });
const core = await Bun.file(path.resolve(root, 'package.json')).json();
const project = await Bun.file(path.resolve(starter, 'package.json')).json();
project.packageManager = core.packageManager;
project.dependencies[core.name] = (await Bun.file(path.resolve(root, 'src/docs/index.tsx')).exists())
    ? `link:${root}`
    : core.version;
writeFileSync(path.resolve(target, 'package.json'), `${JSON.stringify(project, null, 4)}\n`, { flag: 'wx' });
const install = Bun.spawnSync([process.execPath, 'install'], { cwd: target, stdio: ['inherit', 'inherit', 'inherit'] });
if (install.exitCode !== 0) process.exit(install.exitCode || 1);
console.log(`Created ${target}\nRun bun run dev in that directory.`);
