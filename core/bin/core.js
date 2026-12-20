#!/usr/bin/env bun
import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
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

await mkdir(target, { recursive: true });
const entries = await readdir(target);
if (entries.length > 0) {
    console.error(`Directory is not empty: ${target}`);
    process.exit(1);
}

const files = ['index.html', 'main.jsx', 'build.ts', 'plugin.ts', 'bunfig.toml', 'tsconfig.json', 'src'];
await Promise.all(
    files.map((file) =>
        cp(path.resolve(starter, file), path.resolve(target, file), {
            recursive: true,
            force: false,
            errorOnExist: true
        })
    )
);
await writeFile(path.resolve(target, '.gitignore'), 'node_modules/\ndist/\n', { flag: 'wx' });
const core = await Bun.file(path.resolve(root, 'package.json')).json();
const project = await Bun.file(path.resolve(starter, 'package.json')).json();
project.packageManager = core.packageManager;
project.dependencies[core.name] = (await Bun.file(path.resolve(root, 'src/docs/index.tsx')).exists())
    ? `link:${root}`
    : core.version;
await writeFile(path.resolve(target, 'package.json'), `${JSON.stringify(project, null, 4)}\n`, { flag: 'wx' });
const install = Bun.spawn([process.execPath, 'install'], { cwd: target, stdio: ['inherit', 'inherit', 'inherit'] });
const exitCode = await install.exited;
if (exitCode !== 0) process.exit(exitCode);
console.log(`Created ${target}\nRun bun run dev in that directory.`);
