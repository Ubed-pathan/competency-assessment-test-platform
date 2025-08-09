import { useEffect, useState } from 'react';

interface UseDebounceOptions {
  leading?: boolean;
  trailing?: boolean;
}

export function useDebounce<T>(
  value: T,
  delay: number,
  options: UseDebounceOptions = { leading: false, trailing: true }
): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const { leading, trailing } = options;

  useEffect(() => {
    // If leading is true, set the value immediately on first call
    if (leading && debouncedValue === value) {
      return;
    }

    const handler = setTimeout(() => {
      if (trailing) {
        setDebouncedValue(value);
      }
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay, leading, trailing, debouncedValue]);

  // Handle leading edge
  useEffect(() => {
    if (leading) {
      setDebouncedValue(value);
    }
  }, [leading, value]);

  return debouncedValue;
}

export function useDebouncedCallback<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number,
  options: UseDebounceOptions = { leading: false, trailing: true }
): T {
  const [debounced, setDebounced] = useState<{
    lastArgs?: Parameters<T>;
    lastCallTime?: number;
  }>({});

  const { leading, trailing } = options;

  const debouncedCallback = ((...args: Parameters<T>) => {
    const now = Date.now();
    
    if (leading && (!debounced.lastCallTime || now - debounced.lastCallTime > delay)) {
      callback(...args);
      setDebounced({ lastArgs: args, lastCallTime: now });
      return;
    }

    setDebounced({ lastArgs: args, lastCallTime: now });

    setTimeout(() => {
      if (trailing && debounced.lastArgs) {
        callback(...debounced.lastArgs);
      }
    }, delay);
  }) as T;

  return debouncedCallback;
}
