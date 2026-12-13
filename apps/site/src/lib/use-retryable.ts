import { useCallback, useEffect, useEffectEvent, useState } from 'react';

type Result<T> =
  { status: 'ready'; value: T } | { status: 'error'; error: unknown };
export type Retryable<T> = (Result<T> | { status: 'loading' }) & {
  retry: () => void;
};

/**
 * Load a value while `enabled`, again for each new `key` or retry. A ready
 * value stays until the key changes, also when `load` changes identity.
 */
export function useRetryable<T>(
  load: () => Promise<T>,
  key: string,
  enabled = true,
): Retryable<T> {
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<{
    request: string;
    result: Result<T>;
  }>();
  const request = `${key}\n${attempt}`;
  const result = settled?.request === request ? settled.result : undefined;
  const ready = result?.status === 'ready';
  const run = useEffectEvent(load);
  useEffect(() => {
    if (!enabled || ready) return undefined;
    let active = true;
    run().then(
      (value) => {
        if (active) setSettled({ request, result: { status: 'ready', value } });
      },
      (error: unknown) => {
        if (active) setSettled({ request, result: { status: 'error', error } });
      },
    );
    return () => {
      active = false;
    };
  }, [enabled, ready, request]);
  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  return { ...(result ?? { status: 'loading' }), retry };
}
