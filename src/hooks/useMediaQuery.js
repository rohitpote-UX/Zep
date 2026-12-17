import { useSyncExternalStore } from "react";

/**
 * SSR-safe media query hook backed by useSyncExternalStore.
 */
export function useMediaQuery(query, serverFallback = false) {
  const subscribe = (onStoreChange) => {
    if (typeof window === "undefined") {
      return () => {};
    }
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener("change", onStoreChange);
    return () => {
      mediaQuery.removeEventListener("change", onStoreChange);
    };
  };

  const getSnapshot = () => {
    if (typeof window === "undefined") {
      return serverFallback;
    }
    return window.matchMedia(query).matches;
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => serverFallback);
}
