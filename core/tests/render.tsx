import { act } from 'react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfirmationProvider } from '../src/views/action/confirmation';

export function renderStatic(children: ReactNode) {
    const output = document.createElement('section');
    const client = new QueryClient();
    try {
        output.innerHTML = renderToStaticMarkup(
            <MemoryRouter>
                <QueryClientProvider client={client}>{children}</QueryClientProvider>
            </MemoryRouter>
        );
    } finally {
        client.clear();
    }
    return output;
}

export async function withMounted(children: ReactNode, check: (output: HTMLElement) => Promise<void>) {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
    const output = document.createElement('section');
    document.body.append(output);
    const root = createRoot(output);
    const actEnvironment = Object.getOwnPropertyDescriptor(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
    Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', { configurable: true, writable: true, value: true });

    try {
        await act(async () =>
            root.render(
                <MemoryRouter>
                    <QueryClientProvider client={client}>
                        <ConfirmationProvider>{children}</ConfirmationProvider>
                    </QueryClientProvider>
                </MemoryRouter>
            )
        );
        await check(output);
    } finally {
        await act(async () => root.unmount());
        client.clear();
        output.remove();

        if (actEnvironment) Object.defineProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT', actEnvironment);
        else Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
    }
}
