import { useTheme as useNextTheme } from 'next-themes';
import { createContext, useContext } from 'react';

export type Theme = 'light' | 'dark' | 'system';

export const ThemeReady = createContext<boolean | undefined>(undefined);

export function useTheme(): {
    theme: Theme;
    resolvedTheme: 'light' | 'dark' | undefined;
    setTheme: (theme: Theme) => void;
} {
    const { theme, resolvedTheme, setTheme } = useNextTheme();
    const mounted = useContext(ThemeReady);

    if (mounted === undefined) throw new Error('useTheme requires ThemeProvider');
    return {
        theme: mounted && (theme === 'light' || theme === 'dark') ? theme : 'system',
        resolvedTheme: mounted && (resolvedTheme === 'light' || resolvedTheme === 'dark') ? resolvedTheme : undefined,
        setTheme
    };
}
