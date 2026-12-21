export function pagePath(file: string): string {
    return file.replace('./src', '').replace(/(?:\/index)?\.(?:mdx?|jsx)$/u, '');
}
