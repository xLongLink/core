import { writeFile } from 'node:fs/promises';
import * as colors from '../dist/colors.js';
import { handwriting } from '../dist/index.js';

const palette = Object.entries(colors).map(([name, value]) => `    --longlink-${name}: ${value};`);

await writeFile('dist/styles.css', `@import '@fontsource-variable/caveat/index.css';

:root {
${palette.join('\n')}
    --longlink-handwriting: '${handwriting}', cursive;
}
`);
