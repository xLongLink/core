import { ThemeProvider as NextThemeProvider } from 'next-themes';
import { type ReactNode, useEffect, useState } from 'react';

import { ThemeReady, useTheme } from '../hooks/use-theme.js';
import { Button } from './button.js';
import { Icon } from './icon.js';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    return (
        <NextThemeProvider attribute="class" storageKey="ll-theme">
            <ThemeReady value={mounted}>{children}</ThemeReady>
        </NextThemeProvider>
    );
}

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    return (
        <Button
            type="button"
            variant="ghost"
            size="icon-md"
            aria-label={resolvedTheme ? `Switch to ${next} theme` : 'Switch theme'}
            disabled={!resolvedTheme}
            onClick={() => setTheme(next)}
        >
            <Icon icon={next === 'dark' ? 'moon' : 'sun'} size="sm" aria-hidden />
        </Button>
    );
}
