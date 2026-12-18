import { Skeleton as Placeholder } from '../lib/skeleton.js';

export function Skeleton({ shape = 'text' }: { shape?: 'text' | 'avatar' | 'block' }) {
    const sizes = { text: 'h-4 w-full', avatar: 'size-8 rounded-full', block: 'size-full' };
    return <Placeholder aria-hidden="true" className={sizes[shape]} />;
}
