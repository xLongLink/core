import { ImageOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { useImageResource } from '../hooks/use-image-resource.js';
import { Spinner } from '../lib/spinner.js';

/** Displays contained artwork in a fixed frame with a missing-image fallback. */
export function Logo({
    src,
    alt,
    loading = false,
    variant = 'table',
    padding = 'none'
}: {
    src?: string | Blob | null;
    loading?: boolean;
    alt: string;
    variant?: 'table' | 'detail';
    padding?: 'none' | 'default';
}) {
    const source = typeof src === 'string' ? src.trim() || null : loading ? undefined : (src ?? null);
    const detail = variant === 'detail';

    return (
        <span
            className={`relative inline-flex ${detail ? 'size-18' : 'size-10'} shrink-0 items-center justify-center overflow-hidden rounded-lg border border-muted bg-muted align-middle`}
        >
            <LogoContent
                key={typeof source === 'string' ? source : undefined}
                src={source}
                alt={alt}
                detail={detail}
                padded={padding === 'default'}
            />
        </span>
    );
}

function LogoContent({
    src: path,
    alt,
    detail,
    padded
}: {
    src?: string | Blob | null;
    alt: string;
    detail: boolean;
    padded: boolean;
}) {
    const { src, source, unavailable } = useImageResource(path);
    const image = useRef<HTMLImageElement>(null);
    const [decoded, setDecoded] = useState<{ source: Blob | string; status: 'loaded' | 'error' }>();
    const status = decoded?.source === source ? decoded?.status : undefined;

    useEffect(() => {
        const element = image.current;
        if (!element || typeof source !== 'string' || !element.complete) return;
        setDecoded({ source, status: element.naturalWidth === 0 ? 'error' : 'loaded' });
    }, [source]);

    if (unavailable || status === 'error') {
        return (
            <ImageOff
                className={`size-full bg-muted ${detail ? 'p-4.5' : 'p-2.5'} text-muted-foreground`}
                role={alt ? 'img' : undefined}
                aria-label={alt ? `${alt}: Logo unavailable` : undefined}
                aria-hidden={alt ? undefined : true}
            />
        );
    }
    const loading = (
        <Spinner
            className={`absolute text-muted-foreground${detail ? ' size-6' : ''}`}
            aria-label={alt ? `Loading ${alt}` : 'Loading logo'}
        />
    );
    if (source === undefined) return loading;

    return (
        <>
            {status !== 'loaded' && loading}
            <img
                ref={image}
                src={src}
                alt={alt}
                width={detail ? 72 : 40}
                height={detail ? 72 : 40}
                className={`block size-full object-contain object-center${padded ? (detail ? ' p-3' : ' p-1.5') : ''}${status === 'loaded' ? '' : ' invisible'}`}
                onLoad={() => setDecoded({ source, status: 'loaded' })}
                onError={() => setDecoded({ source, status: 'error' })}
            />
        </>
    );
}
