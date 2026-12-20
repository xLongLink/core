import { useEffect, useState } from 'react';

export function useObjectUrl(body?: Blob) {
    const [resource, setResource] = useState<{ body: Blob; url: string }>();

    useEffect(() => {
        const next = body ? { body, url: URL.createObjectURL(body) } : undefined;
        // eslint-disable-next-line react/set-state-in-effect -- Publish the URL owned by this effect's lifetime.
        setResource(next);
        if (next) return () => URL.revokeObjectURL(next.url);
    }, [body]);

    return resource?.body === body ? resource?.url : undefined;
}
