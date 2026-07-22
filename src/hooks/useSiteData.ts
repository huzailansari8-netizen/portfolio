"use client";

import { useSyncExternalStore, useRef, useCallback } from "react";

let listeners: Array<() => void> = [];

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener];
  return () => { listeners = listeners.filter((l) => l !== listener); };
}

export function useSiteData<T>(key: string, fallback: T): T {
  const cacheRef = useRef<Record<string, { value: unknown; raw: string | null }>>({});

  const getSnapshot = useCallback(() => {
    const raw = localStorage.getItem(`portfolio-${key}`);
    const cached = cacheRef.current[key];
    if (cached && cached.raw === raw) return cached.value as T;
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as T;
        cacheRef.current[key] = { value: parsed, raw };
        return parsed;
      } catch {}
    }
    cacheRef.current[key] = { value: fallback, raw: null };
    return fallback;
  }, [key, fallback]);

  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function notifyDataChange() {
  emitChange();
}
