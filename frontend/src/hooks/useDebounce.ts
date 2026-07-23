import { useEffect, useRef, useState } from "react";

export function useDebounce<T>(value: T, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    const timeout = useRef<number | null>(null);

    useEffect(() => {
        if (timeout.current) {
            clearTimeout(timeout.current);
        }

        timeout.current = window.setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            if (timeout.current) {
                clearTimeout(timeout.current);
            }
        };
    }, [value, delay]);

    const flush = () => {
        if (timeout.current) {
            clearTimeout(timeout.current);
        }
        setDebouncedValue(value);
    };

    return { debouncedValue, flush };
}