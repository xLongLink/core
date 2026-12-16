import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { borders } from '../dist/brand/borders.js';
import { Loader, Logo, Wordmark } from '../dist/brand/react.js';

const directory = 'dist/brand/assets';
await mkdir(directory, { recursive: true });
await copyFile('src/brand/styles.css', 'dist/brand/styles.css');

async function save(name: string, element: ReturnType<typeof createElement>) {
    await writeFile(`${directory}/${name}.svg`, renderToStaticMarkup(element) + '\n');
}

const xmlns = 'http://www.w3.org/2000/svg';
for (const theme of ['dark', 'light']) {
    const dark = theme === 'dark';
    await save(`longlink-logo-${theme}`, createElement(Logo, { xmlns, size: 256, fill: dark ? '#fff' : '#111' }));
    await save(`longlink-wordmark-${theme}`, createElement(Wordmark, { xmlns, width: 1939, fill: dark ? '#fff' : '#000' }));
}

for (const variant of ['intro', 'outro'] as const) {
    await save(`longlink-loader-${variant}`, createElement(Loader, { xmlns, variant, size: 256 }));
}

for (const [name, { viewBox, path }] of Object.entries(borders)) {
    await save(`${name}-border`, createElement('svg', { xmlns, viewBox, preserveAspectRatio: 'none' },
        createElement('path', { d: path, fill: 'none', stroke: 'black', strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' })
    ));
}
