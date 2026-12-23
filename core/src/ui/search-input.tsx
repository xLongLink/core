import { X } from 'lucide-react';
import { useRef } from 'react';

import { Button } from './button.js';
import { Input } from './input.js';
import { Stack } from './stack.js';

export function SearchInput({
    'aria-label': label,
    placeholder,
    value,
    onChange
}: {
    'aria-label': string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
}) {
    const input = useRef<HTMLInputElement>(null);
    return (
        <Stack direction="horizontal" gap={1} align="center">
            <Input ref={input} aria-label={label} placeholder={placeholder} value={value} onChange={onChange} />
            {value !== '' && (
                <Button
                    type="button"
                    size="icon-md"
                    variant="ghost"
                    aria-label={`Clear ${label}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                        onChange('');
                        input.current?.focus({ preventScroll: true });
                    }}
                >
                    <X aria-hidden />
                </Button>
            )}
        </Stack>
    );
}
