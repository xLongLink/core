import { controlProps, type PublicProps } from '../lib/props.js';
import { useState, type ComponentProps } from 'react';
import { Skeleton } from '../lib/skeleton.js';
import { useImageResource } from '../hooks/use-image-resource.js';
import { AspectRatio } from '../lib/aspect-ratio.js';

type ImageProps = Omit<PublicProps<ComponentProps<'img'>>, 'src' | 'alt'> & {
    src: string | Blob | null | undefined;
    /** Accessible description of the photo. */
    alt: string;
    /** Optional frame ratio; omitted images retain their intrinsic proportions. */
    ratio?: number;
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

    // Keep framing opt-in and prevent native source overrides from replacing the source.
    const content =
        unavailable || (broken !== undefined && broken === source) ? (
            <div
                className="flex size-full items-center justify-center text-sm text-muted-foreground"
                role="status"
                aria-label={alt ? `${alt}: Photo unavailable` : undefined}
            >
                Photo unavailable
            </div>
        ) : source === undefined ? (
            <Skeleton className={ratio === undefined ? 'h-24 w-full' : 'size-full'} aria-hidden="true" />
        ) : (
            <img
                {...controlProps(props)}
                ref={ref}
                src={localSrc}
                alt={alt}
                className={ratio === undefined ? 'h-auto max-w-full' : 'size-full object-cover'}
                onError={(event) => {
                    setBroken(source);
                    onError?.(event);
                }}
            />
        );

    return ratio === undefined ? (
        content
    ) : (
        <AspectRatio ratio={ratio} className="overflow-hidden">
            {content}
        </AspectRatio>
    );
}
