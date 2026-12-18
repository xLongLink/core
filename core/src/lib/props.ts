import type { ComponentProps, ElementType, ReactNode } from 'react';

type StylingProp =
    | 'className'
    | 'classNames'
    | 'style'
    | 'styles'
    | `${string}ClassName`
    | `${string}ClassNames`
    | `${string}Style`
    | `${string}Styles`
    | 'components'
    | 'render'
    | 'dangerouslySetInnerHTML';

export type PublicProps<Props> = Props extends unknown ? Omit<Props, StylingProp> : never;

/** JavaScript callers can pass properties that TypeScript excludes. */
export function controlProps<Props extends object>(props: Props): Props {
    if (!('className' in props || 'style' in props || 'dangerouslySetInnerHTML' in props)) return props;
    const clean = { ...props };
    for (const key of ['className', 'style', 'dangerouslySetInnerHTML'] as const) {
        Reflect.deleteProperty(clean, key);
    }
    return clean;
}

export type PublicComponent<Component extends ElementType> = (
    props: PublicProps<ComponentProps<Component>>
) => ReactNode;
