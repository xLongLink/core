import { fallbackLanguage, fileLanguage, sourceFile } from './languages';

/** URL of a page file. A translation shares the URL of its source: `./src/docs/index.de.mdx` is `/docs`. */
export function pagePath(file: string): string {
    return sourceFile(file)
        .replace('./src', '')
        .replace(/(?:\/index)?\.(?:mdx?|jsx)$/u, '');
}

/** Translations whose source page does not exist. They would never be shown, so the build rejects them. */
export function orphanTranslations(files: readonly string[]): string[] {
    const sources = new Set(files.filter((file) => fileLanguage(file) === fallbackLanguage));
    return files.filter((file) => fileLanguage(file) !== fallbackLanguage && !sources.has(sourceFile(file)));
}
