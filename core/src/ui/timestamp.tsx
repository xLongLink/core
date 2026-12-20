import { controlProps, type PublicProps } from '../lib/props.js';
import { useState, useSyncExternalStore, type ComponentPropsWithoutRef } from 'react';
import { formatTimestamp, formatRelativeTimestamp, type TimestampFormat } from '../lib/timestamp.js';
import { Check, Copy } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { Button } from './button.js';
import { Popover, PopoverContent, PopoverTrigger } from '../lib/popover.js';

const subscribe = () => () => undefined;

const clientClock = () => true;

const serverClock = () => false;

/** Formats a date or timestamp using the standard date formats. */
export function Timestamp({
    value,
    format = 'date_time',
    timeZone,
    ...props
}: Omit<PublicProps<ComponentPropsWithoutRef<'span'>>, 'children'> & {
    value: number | string;
    format?: TimestampFormat;
    timeZone?: string;
}) {
    const canReadClock = useSyncExternalStore(subscribe, clientClock, serverClock);
    const [now, setNow] = useState<number | null>(() => (format === 'relative' && canReadClock ? Date.now() : null));

    // Preserve the server's UTC placeholder and switch to relative wording only after hydration.
    // eslint-disable-next-line react/purity -- Seed the client clock once without changing the hydration markup.
    if (format === 'relative' && canReadClock && now === null) setNow(Date.now());

    const date = new Date(typeof value === 'number' && value < 1e12 ? value * 1000 : value);

    if (Number.isNaN(date.getTime())) return null;

    const relative = format === 'relative' && now !== null;
    const text = relative
        ? formatRelativeTimestamp(date, now)
        : formatTimestamp(date, format === 'relative' ? 'date_time' : format, format === 'relative', false, timeZone);

    // Only relative timestamps expose the copyable absolute-date details.
    return (
        <span data-slot="timestamp" {...controlProps(props)} className="text-xs text-muted-foreground">
            {relative ? (
                <TimestampDetails date={date}>{text}</TimestampDetails>
            ) : (
                <time dateTime={date.toISOString()}>{text}</time>
            )}
        </span>
    );
}

/** Shows the relative timestamp's keyboard-accessible, copyable absolute instant. */
function TimestampDetails({ children, date }: { children: string; date: Date }) {
    const triggerId = useId();
    const [open, setOpen] = useState(false);
    const [copies, setCopies] = useState(0);
    const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const suppressFocus = useRef(false);
    const mounted = useRef(false);

    // Derive the absolute-date details from the timestamp's instant.
    const dateTime = date.toISOString();
    const fullDate = formatTimestamp(date, 'full');
    const label = formatTimestamp(date, 'full', false, true);
    const zoneName =
        new Intl.DateTimeFormat('en', { timeZoneName: 'long' })
            .formatToParts(date)
            .find((part) => part.type === 'timeZoneName')?.value ?? '';

    // A pending clipboard write must not start a feedback timer after the card unmounts.
    useEffect(() => {
        mounted.current = true;

        return () => {
            mounted.current = false;

            if (resetTimer.current !== null) clearTimeout(resetTimer.current);
        };
    }, []);

    // Clipboard denial is a silent no-op; only a completed write reports success.
    async function copy() {
        try {
            await navigator.clipboard.writeText(fullDate);
        } catch {
            return;
        }

        if (!mounted.current) return;
        setCopies((previous) => previous + 1);

        if (resetTimer.current !== null) clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => setCopies(0), 1500);
    }

    return (
        <Popover
            open={open}
            triggerId={triggerId}
            onOpenChange={(next, details) => {
                if (!next && details.reason === 'escape-key') suppressFocus.current = true;
                setOpen(next);
            }}
        >
            <PopoverTrigger
                id={triggerId}
                nativeButton={false}
                openOnHover
                delay={300}
                closeDelay={200}
                onFocus={() => {
                    if (!suppressFocus.current) setOpen(true);
                }}
                onBlur={() => {
                    suppressFocus.current = false;
                }}
                render={(props) => (
                    <time
                        {...controlProps(props)}
                        className="text-inherit underline decoration-input decoration-dashed underline-offset-2 [font:inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        dateTime={dateTime}
                        aria-label={label}
                        // eslint-disable-next-line jsx-a11y/aria-role -- Clear the primitive’s default role.
                        role={undefined}
                        aria-haspopup={undefined}
                        aria-expanded={undefined}
                    >
                        {children}
                    </time>
                )}
            />
            <PopoverContent
                side="top"
                className="w-auto max-w-(--available-width)"
                aria-label="Timestamp details"
                initialFocus={false}
            >
                <dl className="m-0 p-0">
                    <dt className="sr-only">{zoneName}</dt>
                    <dd className="m-0 flex items-center gap-4 p-0 whitespace-nowrap">
                        <span>{fullDate}</span>
                        <Button
                            variant="ghost"
                            type="button"
                            size="icon-sm"
                            aria-label={copies > 0 ? 'Copied' : `Copy ${fullDate}`}
                            title={copies > 0 ? 'Copied' : 'Copy'}
                            onClick={() => {
                                void copy();
                            }}
                        >
                            {copies > 0 ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                        </Button>
                    </dd>
                </dl>
                <span className="sr-only" role="status" aria-live="polite">
                    <span key={copies}>{copies > 0 ? 'Copied' : ''}</span>
                </span>
            </PopoverContent>
        </Popover>
    );
}
