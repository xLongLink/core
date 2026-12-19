/** Map a guide source relative to src/ to its public route. */
export function guidePath(source: string) {
    return source.replace(/\.(mdx?|jsx)$/, '').replace(/(^|\/)index$/, '');
}
