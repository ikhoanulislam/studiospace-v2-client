"use client";

import { useSyncExternalStore } from "react";

const EVENT = "studiospace-preferences";
const EMPTY: string[] = [];

const cache = new Map<
  string,
  { raw: string; value: string[] }
>();

function read(key: string): string[] {
  if (typeof window === "undefined") return EMPTY;

  try {
    const raw = localStorage.getItem(key) || "[]";
    const previous = cache.get(key);

    if (previous?.raw === raw) return previous.value;

    const parsed = JSON.parse(raw);

    const value = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is string =>
            typeof item === "string"
        )
      : [];

    cache.set(key, { raw, value });

    return value;
  } catch {
    return EMPTY;
  }
}

function write(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVENT));
    return true;
  } catch {
    return false;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useWishlist() {
  const key = "ss-wishlist-v1";

  const ids = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY
  );

  function toggle(id: string) {
    const current = read(key);

    return write(
      key,
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  return { ids, toggle };
}

export function useRecentlyViewed() {
  const key = "ss-recent-v1";

  const ids = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY
  );

  function remember(id: string) {
    return write(
      key,
      [id, ...read(key).filter(item => item !== id)]
        .slice(0, 12)
    );
  }

  return { ids, remember };
}
