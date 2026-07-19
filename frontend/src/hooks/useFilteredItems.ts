import { useMemo } from "react";


export function useFilteredItems<T>( items: T[] | undefined, search: string, getSearchValue: (item: T) => string ) {
    return useMemo(() => {
        if (!items) return [];

        const query = search.toLowerCase().trim();

        if (!query) return items;

        return items.filter((item) =>
            getSearchValue(item).toLowerCase().includes(query)
        );
    }, [items, search, getSearchValue]);
}