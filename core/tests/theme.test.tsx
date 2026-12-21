import { expect, it } from 'bun:test';

import userEvent from '@testing-library/user-event';

import { useTheme } from '../src/hooks/use-theme';
import { ThemeProvider, ThemeToggle } from '../src/ui/theme';
import { actAsync, withMounted } from './render';

it('switches from the saved theme by keyboard and lets another control restore the system preference', async () => {
    function Reset() {
        const { theme, setTheme } = useTheme();
        return <button onClick={() => setTheme('system')}>{theme}</button>;
    }

    const user = userEvent.setup();
    const html = document.documentElement;
    const original = html.className;
    const scheme = html.style.colorScheme;
    const saved = localStorage.getItem('ll-theme');
    try {
        localStorage.setItem('ll-theme', 'dark');
        await withMounted(
            <ThemeProvider>
                <ThemeToggle />
                <Reset />
            </ThemeProvider>,
            async (root) => {
                const [toggle, reset] = root.querySelectorAll('button');
                expect(toggle.getAttribute('aria-label')).toBe('Switch to light theme');
                toggle.focus();
                await actAsync(() => user.keyboard('{Enter}'));
                expect(html.classList.contains('light')).toBe(true);
                expect(localStorage.getItem('ll-theme')).toBe('light');
                expect(toggle.getAttribute('aria-label')).toBe('Switch to dark theme');
                expect(reset.textContent).toBe('light');

                await actAsync(() => reset.click());
                expect(reset.textContent).toBe('system');
                const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                expect(html.classList.contains(dark ? 'dark' : 'light')).toBe(true);
            }
        );
    } finally {
        html.className = original;
        html.style.colorScheme = scheme;
        if (saved === null) localStorage.removeItem('ll-theme');
        else localStorage.setItem('ll-theme', saved);
    }
});
