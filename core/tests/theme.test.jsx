import { expect, it } from 'bun:test';
import { readFile } from 'node:fs/promises';

import { compile } from 'tailwindcss';

import { Badge } from '../src/ui/badge';
import { Button } from '../src/ui/button';
import { Frame } from '../src/ui/frame';
import { withMounted } from './render';

it('updates mounted controls and surfaces when a shadcn palette changes', async () => {
    // Happy DOM needs unlayered utilities to compute styles.
    const tailwind = await compile('@import "tailwindcss/theme.css"; @import "./tailwind.css"; @tailwind utilities;', {
        async loadStylesheet(file) {
            const url = file.startsWith('.')
                ? new URL(`../src/ui/${file}`, import.meta.url)
                : new URL(import.meta.resolve(file));
            return { base: '', content: await readFile(url, 'utf8') };
        }
    });
    await withMounted(
        <Frame>
            <Button>Save</Button>
            <Badge variant="destructive">Expired</Badge>
        </Frame>,
        async (output) => {
            const classes = Array.from(output.querySelectorAll('[class]')).flatMap((node) => [...node.classList]);
            const sheet = document.createElement('style');
            sheet.textContent = `${tailwind.build(classes)}
                :root { --primary: navy; --primary-foreground: white; --destructive: maroon; }
                .dark { --primary: cyan; --primary-foreground: black; --card: purple; --card-foreground: ivory; --destructive: pink; }`;
            document.head.append(sheet);
            try {
                const button = output.querySelector('button');
                const badge = output.querySelector('[data-slot="badge"]');
                const panel = output.querySelector('[data-slot="frame-panel"]');
                expect(getComputedStyle(button).backgroundColor).toBe('navy');
                expect(getComputedStyle(button).color).toBe('white');
                expect(getComputedStyle(badge).color).toBe('maroon');

                output.classList.add('dark');
                expect(getComputedStyle(button).backgroundColor).toBe('cyan');
                expect(getComputedStyle(button).color).toBe('black');
                expect(getComputedStyle(badge).color).toBe('pink');
                expect(getComputedStyle(panel).backgroundColor).toBe('purple');
                expect(getComputedStyle(panel).color).toBe('ivory');
            } finally {
                sheet.remove();
            }
        }
    );
});
