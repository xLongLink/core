import { createContext, useContext } from 'react';
import { isCancelledError } from '@tanstack/react-query';

type ErrorReporter = (cause: unknown) => void;

export const ApiErrorContext = createContext<ErrorReporter | null>(null);

/** Returns the root-owned reporter for requests outside TanStack Query. */
export function useApiError(): ErrorReporter {
    const reportError = useContext(ApiErrorContext);

    if (reportError === null) throw new Error('API error reporting requires Root');

    return reportError;
}

/** Ignores canceled work without hiding timeouts or other transport failures. */
export function isCanceledRequest(cause: unknown): boolean {
    return isCancelledError(cause) || (cause instanceof Error && cause.name === 'AbortError');
}
