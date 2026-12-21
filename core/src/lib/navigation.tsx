import { type ComponentProps, type ComponentType, createContext, useContext } from 'react';

type AnchorProps = ComponentProps<'a'>;

export const AnchorContext = createContext<ComponentType<AnchorProps> | 'a'>('a');
export const PathContext = createContext<string | undefined>(undefined);

export function Anchor({ isExternalLink, ...props }: AnchorProps & { isExternalLink?: boolean }) {
    const routed = useContext(AnchorContext);
    const Component = isExternalLink ? 'a' : routed;
    return <Component {...props} />;
}
