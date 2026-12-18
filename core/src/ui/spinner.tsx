import { Spinner as Indicator } from '../lib/spinner.js';

export function Spinner({ label = 'Loading' }: { label?: string }) {
    return <Indicator aria-label={label} className="motion-reduce:animate-none" />;
}
