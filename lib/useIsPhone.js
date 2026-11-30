"use client";

import { useSyncExternalStore } from "react";

// True on phone-sized screens: narrower than Tailwind's md breakpoint
// (48rem), the same line the layout switches at (one panel vs two).
// Same useSyncExternalStore pattern as useSession; the server has no
// screen, so it (and the first render) says false.
const query = "(width < 48rem)";

function subscribe(onChange) {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
}

export default function useIsPhone() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
