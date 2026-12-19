#!/usr/bin/env bun
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [command, directory = 'docs', ...extra] = Bun.argv.slice(2);
const usage = 'Usage: bunx @xlonglink/core init [directory]';
if (command === '--help' || directory === '--help') {
    console.log(usage);
    process.exit(0);
}
if (command !== 'init' || !directory || directory.startsWith('-') || extra.length) {
    console.error(usage);
    process.exit(1);
}

const target = resolve(directory);
const root = resolve(import.meta.dir, '..');
const starter = resolve(root, 'dist/starter');
if (!(await Bun.file(resolve(starter, 'package.json')).exists())) {
    console.error('Build Core before running the local CLI.');
    process.exit(1);
}

mkdirSync(target, { recursive: true });
if (readdirSync(target).length) {
    console.error(`Directory is not empty: ${target}`);
    process.exit(1);
}

for (const file of readdirSync(starter)) {
    cpSync(resolve(starter, file), resolve(target, file), { recursive: true, force: false, errorOnExist: true });
}
writeFileSync(resolve(target, '.gitignore'), 'node_modules/\ndist/\n', { flag: 'wx' });
writeFileSync(resolve(target, 'bunfig.toml'), '[serve.static]\nplugins = ["./scripts/plugin.ts"]\n', { flag: 'wx' });
if (await Bun.file(resolve(root, 'src/docs/components.tsx')).exists()) {
    const manifest = Bun.file(resolve(target, 'package.json'));
    const project = await manifest.json();
    project.dependencies['@xlonglink/core'] = `link:${root}`;
    await Bun.write(manifest, JSON.stringify(project, null, 4) + '\n');
}
const install = Bun.spawnSync([process.execPath, 'install'], { cwd: target, stdio: ['inherit', 'inherit', 'inherit'] });
if (install.exitCode !== 0) process.exit(install.exitCode || 1);
console.log(`Created ${target}\nRun bun run dev in that directory.`);
