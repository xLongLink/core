import { act } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';

import { ConfirmationProvider } from '../src/ui/confirmation';

export function actAsync(action: () => unknown) {
    return act(async () => {
        await action();
    });
}

export function renderStatic(children: ReactNode) {
    const output = document.createElement('section');
    output.innerHTML = renderToStaticMarkup(children);
    return output;
}

export async function withMounted(children: ReactNode, check: (output: HTMLElement) => void | Promise<void>) {
    const output = document.createElement('section');
    document.body.append(output);
    const root = createRoot(output);
    const actEnvironment = Object.getOwnPropertyDescriptor(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
    Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', { configurable: true, writable: true, value: true });

    try {
        await actAsync(() => root.render(<ConfirmationProvider>{children}</ConfirmationProvider>));
        await check(output);
    } finally {
        await actAsync(() => root.unmount());
        output.remove();

        if (actEnvironment) Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', actEnvironment);
        else Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
    }
}
