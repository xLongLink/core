/**
 * Languages the documentation is published in. The first entry is the fallback language: its pages keep
 * their URLs, and readers of another language see them wherever a translation is missing.
 */
export const languages = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' }
] as const;

export type Language = (typeof languages)[number]['code'];

export const fallbackLanguage: Language = languages[0].code;

// `(?!)` never matches, so a site with only the fallback language has no translations.
const translated =
    languages
        .slice(1)
        .map(({ code }) => code)
        .join('|') || '(?!)';
const suffix = new RegExp(`\\.(${translated})(?=\\.(?:mdx?|jsx)$)`, 'u');
const prefix = new RegExp(`^/(${translated})(?=/|$)`, 'u');

/** Language of a page file: `guide.de.mdx` is German, `guide.mdx` is written in the fallback language. */
export function fileLanguage(file: string): Language {
    return (suffix.exec(file)?.[1] as Language | undefined) ?? fallbackLanguage;
}

/** Page file a translation belongs to: `guide.de.mdx` translates `guide.mdx`. */
export function sourceFile(file: string): string {
    return file.replace(suffix, '');
}

/** Language of a path below the site base: `/de/guide` is German, `/guide` is the fallback language. */
export function pathLanguage(pathname: string): Language {
    return (prefix.exec(pathname)?.[1] as Language | undefined) ?? fallbackLanguage;
}

/** Path of a page in a language: `/guide` is `/de/guide` in German and stays `/guide` in the fallback language. */
export function localizedPath(path: string, language: Language): string {
    return language === fallbackLanguage ? path : `/${language}${path}`;
}
