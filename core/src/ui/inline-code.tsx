import * as React from 'react';

import { controlProps, type PublicProps } from '../lib/props.js';

function InlineCode({ ...props }: PublicProps<React.ComponentProps<'code'>>) {
    // Keep inline code readable without preventing long tokens from wrapping.
    return (
        <code
            className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm leading-[inherit] font-semibold text-foreground wrap-break-word [word-break:break-word]"
            {...controlProps(props)}
        />
    );
}

export { InlineCode };
