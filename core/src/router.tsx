import { type ComponentProps, type ReactNode, useEffect } from 'react';
import { BrowserRouter, useHref, useInRouterContext, useLinkClickHandler, useLocation } from 'react-router';

import { AnchorContext, PathContext } from './lib/navigation.js';

function RouterAnchor({ href, onClick, ...props }: ComponentProps<'a'>) {
    const path = href?.trim();
    const internal =
        path &&
        !/^(?:[a-z][a-z\d+.-]*:|[/\\]{2})/iu.test(path) &&
        (props.download === undefined || props.download === false);
    const to = internal ? path : '.';
    const resolved = useHref(to);
    const navigate = useLinkClickHandler(to, { target: props.target });
    return (
        <a
            {...props}
            href={internal ? resolved : href}
            onClick={(event) => {
                onClick?.(event);
                if (internal && !event.defaultPrevented) navigate(event);
            }}
        />
    );
}

function Navigation({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    return (
        <AnchorContext value={RouterAnchor}>
            <PathContext value={pathname}>{children}</PathContext>
        </AnchorContext>
    );
}

export function Router({ children }: { children: ReactNode }) {
    const content = <Navigation>{children}</Navigation>;
    if (useInRouterContext()) return content;
    const basename = document.querySelector('base[href]') ? new URL(document.baseURI).pathname : '/';
    return <BrowserRouter basename={basename}>{content}</BrowserRouter>;
}

/** Mount inside the page's Suspense boundary so fragment targets are available. */
export function ScrollToSection() {
    const location = useLocation();
    useEffect(() => {
        if (!location.hash) {
            window.scrollTo(0, 0);
            return;
        }
        let id = location.hash.slice(1);
        try {
            id = decodeURIComponent(id);
        } catch {
            // Keep malformed fragments as literal IDs.
        }
        document.getElementById(id)?.scrollIntoView();
    }, [location]);
    return null;
}
