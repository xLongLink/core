import { useTheme as useNextTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';

export function useTheme(): {
    theme: Theme;
    resolvedTheme: 'light' | 'dark' | undefined;
    setTheme: (theme: Theme) => void;
} {
    const { themes, theme, resolvedTheme, setTheme } = useNextTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!themes.length) throw new Error('useTheme requires ThemeProvider');
    return {
        theme: mounted && (theme === 'light' || theme === 'dark') ? theme : 'system',
        resolvedTheme: mounted && (resolvedTheme === 'light' || resolvedTheme === 'dark') ? resolvedTheme : undefined,
        setTheme
    };
}
