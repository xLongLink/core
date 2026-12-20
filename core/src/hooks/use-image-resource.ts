import { useObjectUrl } from './use-object-url.js';

export function useImageResource(source?: string | Blob | null) {
    const url = useObjectUrl(source instanceof Blob ? source : undefined);
    return {
        source: source ?? undefined,
        src: typeof source === 'string' ? source : url,
        unavailable: source === null
    };
}
