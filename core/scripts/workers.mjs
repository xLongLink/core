import { peerDependencies } from '../package.json' with { type: 'json' };

for (const [name, file] of [
    ['maplibre-gl', 'dist/maplibre-gl-worker.mjs'],
    ['pdfjs-dist', 'build/pdf.worker.min.mjs']
]) {
    const { version } = await Bun.file(`node_modules/${name}/package.json`).json();
    if (version !== peerDependencies[name])
        throw new Error(`Expected ${name}@${peerDependencies[name]}, got ${version}`);
    const source = await Bun.file(`node_modules/${name}/${file}`).text();
    await Bun.write(
        `src/workers/${name}.ts`,
        `const source: string = ${JSON.stringify(source)};\nexport default source;\n`
    );
}
