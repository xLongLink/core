import { writeFile } from 'node:fs/promises';
import * as colors from '../dist/brand/colors.js';
import { handwriting } from '../dist/brand/index.js';

const palette = Object.entries(colors).map(([name, value]) => `    --longlink-${name}: ${value};`);

await writeFile('dist/brand.css', `@import '@fontsource-variable/caveat/index.css';

:root {
${palette.join('\n')}
    --longlink-handwriting: '${handwriting}', cursive;
    --longlink-sketch-border: url('../src/brand/assets/sketch-border.svg');
    --longlink-command-border: url('../src/brand/assets/command-border.svg');
    --longlink-hatching: repeating-linear-gradient(135deg, #0009 0 .6px, transparent 1px 2.6px),
        repeating-linear-gradient(139deg, #0006 0 .5px, transparent .9px 4.3px);
}
`);
