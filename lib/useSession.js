"use client";

import { useSyncExternalStore } from "react";
import { getToken, getUser } from "./session";

// Who's logged in, for components that show or hide things.
//
// useSyncExternalStore is React's hook for reading something that lives
// outside React, like sessionStorage. It takes three functions:
//   - subscribe: how to hear about changes. lib/session.js fires a
//     "session-change" event on login and logout, so listen for that.
//   - getSnapshot: the value in the browser.
//   - getServerSnapshot: the value on the server, which has no
//     sessionStorage. React also uses it for the browser's first render, so
//     both match (no hydration error), then re-renders with the real value.
//
// The snapshot is the raw string from storage, because React compares
// snapshots with === and JSON.parse would make a new object every time.
function subscribe(onChange) {
  window.addEventListener("session-change", onChange);
  return () => window.removeEventListener("session-change", onChange);
}

function getSnapshot() {
  return getToken() ? sessionStorage.getItem("user") : null;
}

function getServerSnapshot() {
  return undefined;
}

// `loaded` is false until the browser value is known, so callers can wait
// instead of treating "not read yet" as "logged out".
export default function useSession() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return {
    user: snapshot ? getUser() : null,
    loaded: snapshot !== undefined,
  };
}
