import { peerDependencies } from './package.json' with { type: 'json' };

for (const [name, file] of [
    ['maplibre-gl', 'dist/maplibre-gl-worker.mjs'],
    ['pdfjs-dist', 'build/pdf.worker.min.mjs']
] as const) {
    const root = `${import.meta.dir}/node_modules/${name}`;
    const { version } = await Bun.file(`${root}/package.json`).json();
    if (version !== peerDependencies[name])
        throw new Error(`Expected ${name}@${peerDependencies[name]}, got ${version}`);
    const source = await Bun.file(`${root}/${file}`).text();
    await Bun.write(
        `${import.meta.dir}/src/workers/${name}.ts`,
        `const source: string = ${JSON.stringify(source)};\nexport default source;\n`
    );
}
