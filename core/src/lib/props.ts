import { createElement, type ComponentProps, type ComponentType, type ElementType, type ReactNode } from 'react';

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
    let clean = props;
    for (const key of Object.keys(props)) {
        if (!/^(?:classNames?|styles?|components|render|dangerouslySetInnerHTML)$|(?:ClassNames?|Styles?)$/.test(key))
            continue;
        if (clean === props) clean = { ...props };
        Reflect.deleteProperty(clean, key);
    }
    return clean;
}

export function publicComponent<Props extends object>(Component: ComponentType<Props>) {
    return function PublicControl(props: Props) {
        return createElement(Component, controlProps(props));
    };
}

export type PublicComponent<Component extends ElementType> = (
    props: PublicProps<ComponentProps<Component>>
) => ReactNode;
