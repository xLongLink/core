import { useContext, useEffect } from 'react';
import { UrlStateContext } from '../view-capabilities.js';

export function useUrlState(id: string | undefined) {
    const navigation = useContext(UrlStateContext);
    const subscribe = navigation?.subscribe;
    useEffect(() => {
        if (id && subscribe) return subscribe(id);
    }, [id, subscribe]);
    return id ? navigation : null;
}
