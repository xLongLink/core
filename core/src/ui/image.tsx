import { type ComponentProps, useState } from 'react';

import { useImageResource } from '../hooks/use-image-resource.js';
import { controlProps, type PublicProps } from '../lib/props.js';
import { Skeleton } from '../lib/skeleton.js';
import { cn } from '../utils.js';

type ImageProps = Omit<PublicProps<ComponentProps<'img'>>, 'src' | 'alt'> & {
    src: string | Blob | null | undefined;
    /** Accessible description of the photo. */
    alt: string;
    /** Optional frame ratio; omitted images retain their intrinsic proportions. */
    ratio?: number;
    fit?: 'cover' | 'contain';
    maxHeight?: number;
    hideOnError?: boolean;
    srcSet?: never;
    srcset?: never;
    children?: never;
    dangerouslySetInnerHTML?: never;
};

export function Image(props: ImageProps) {
    return <ImageContent key={typeof props.src === 'string' ? props.src : undefined} {...controlProps(props)} />;
}

function ImageContent({
    src,
    alt,
    ratio,
    fit,
    maxHeight,
    hideOnError,
    onError,
    ref,
    srcSet: _srcSet,
    srcset: _srcset,
    children: _children,
    dangerouslySetInnerHTML: _html,
    ...props
}: ImageProps) {
    const { src: localSrc, source, unavailable } = useImageResource(src);
    const [broken, setBroken] = useState<Blob | string>();
    const failed = unavailable || src === '' || (broken !== undefined && broken === source);
    if (failed && hideOnError) return null;
    const framed = ratio !== undefined || maxHeight !== undefined;

    // Keep framing opt-in and prevent native source overrides from replacing the source.
    const content = failed ? (
        <div
            className="flex size-full items-center justify-center text-sm text-muted-foreground"
            style={{ maxHeight }}
            role="status"
            aria-label={alt ? `${alt}: Photo unavailable` : undefined}
        >
            Photo unavailable
        </div>
    ) : source === undefined ? (
        <Skeleton
            className={ratio === undefined ? 'h-24 w-full' : 'size-full'}
            style={{ maxHeight }}
            aria-hidden="true"
        />
    ) : (
        <img
            {...props}
            ref={ref}
            src={localSrc}
            alt={alt}
            className={cn(
                ratio === undefined ? 'h-auto' : 'h-full',
                framed ? 'w-full' : 'max-w-full',
                fit === 'contain' ? 'object-contain' : (framed || fit === 'cover') && 'object-cover'
            )}
            style={{ maxHeight }}
            onError={(event) => {
                setBroken(source);
                onError?.(event);
            }}
        />
    );

    return ratio === undefined ? (
        content
    ) : (
        <div className="relative overflow-hidden" style={{ aspectRatio: ratio, maxHeight }}>
            {content}
        </div>
    );
}
